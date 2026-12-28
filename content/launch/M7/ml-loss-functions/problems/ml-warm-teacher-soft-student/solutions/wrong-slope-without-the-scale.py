import sys
import numpy as np


def student_loss(logits, teacher, labels, heat, mix):
    def log_chances(s):
        s = s - s.max(axis=1, keepdims=True)
        return s - np.log(np.exp(s).sum(axis=1, keepdims=True))

    n = len(logits)
    rows = np.arange(n)
    plain = log_chances(logits)
    warm = log_chances(logits / heat)
    goal = teacher ** (1.0 / heat)
    goal = goal / goal.sum(axis=1, keepdims=True)
    log_goal = np.log(np.where(goal > 0, goal, 1.0))
    hard = -plain[rows, labels].mean()
    soft = heat ** 2 * (goal * (log_goal - warm)).sum(axis=1).mean()
    slope_hard = np.exp(plain)
    slope_hard[rows, labels] -= 1.0
    slope_soft = (np.exp(warm) - goal) / heat
    total = (1 - mix) * hard + mix * soft
    return hard, soft, total, ((1 - mix) * slope_hard + mix * slope_soft) / n


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, heat, mix = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        logits = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        teacher = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        hard, soft, total, slopes = student_loss(logits, teacher, labels, heat, mix)
        print("%.8f %.8f %.8f" % (hard, soft, total))
        for row in slopes:
            print(" ".join("%.8f" % v for v in row))


main()
