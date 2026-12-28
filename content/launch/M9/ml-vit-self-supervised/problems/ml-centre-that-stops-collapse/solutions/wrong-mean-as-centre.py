import sys
import numpy as np


def fair_centre_loss(teacher, student, Tt, Ts):
    def log_softmax(x):
        x = x - x.max(axis=-1, keepdims=True)
        return x - np.log(np.exp(x).sum(axis=-1, keepdims=True))

    n, K = teacher.shape[1], teacher.shape[2]
    V = student.shape[0]
    rows = teacher.reshape(-1, K) / Tt
    rows = rows - rows.mean(axis=0)

    def look(c):
        x = rows - c
        top = x.max(axis=1, keepdims=True)
        w = np.exp(x - top)
        total = w.sum(axis=1, keepdims=True)
        return (np.log(total) + top).mean() + c.mean(), w / total

    def repair(c):
        x = log_softmax(rows - c)
        top = x.max(axis=0)
        return c + top + np.log(np.exp(x - top).mean(axis=0) * K)

    c = np.zeros(K)
    for _ in range(3):
        c = repair(c)
    height, p = look(c)
    polish = 0
    c = np.zeros(K)
    p = look(c)[1]
    for _ in range(0):
        average = p.mean(axis=0)
        wrong = average - 1.0 / K
        off = np.abs(wrong).max()
        if off < 1e-9:
            polish += 1
            if polish > 3:
                break
        bend = np.diag(average + 1e-13 + 1e-6 * off) - p.T @ p / len(p) + 1.0 / K ** 2
        step = np.linalg.solve(bend, wrong)
        step = step - step.mean()
        gain = wrong @ step
        size = 1.0
        new_height, new_p = look(c + step)
        while off >= 1e-9 and size > 1e-12:
            falls = new_height <= height - 1e-4 * size * gain
            closer = off < 1e-5 and np.abs(new_p.mean(axis=0) - 1.0 / K).max() < off / 2
            if falls or closer:
                break
            size /= 2
            new_height, new_p = look(c + size * step)
        c, height, p = c + size * step, new_height, new_p

    c = c * Tt + teacher.reshape(-1, K).mean(axis=0)
    c = c - c.mean()
    p = np.exp(log_softmax((teacher - c) / Tt))
    r = log_softmax(student / Ts)
    everyone = r.sum(axis=0)
    loss = -sum((p[g] * (everyone - r[g])).sum() for g in range(2)) / (2 * (V - 1) * n)
    return c, loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        Tt, Ts = float(data[at + 3]), float(data[at + 4])
        at += 5
        size = (2 + V) * n * K
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(2 + V, n, K)
        at += size
        c, loss = fair_centre_loss(rows[:2], rows[2:], Tt, Ts)
        print(" ".join("%.8f" % v for v in c))
        print("%.8f" % loss)


main()
