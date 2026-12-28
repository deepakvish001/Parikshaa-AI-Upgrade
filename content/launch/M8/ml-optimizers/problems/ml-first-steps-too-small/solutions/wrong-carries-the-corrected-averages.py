import sys
import numpy as np


def train(w, grads, lr, beta1, beta2, eps, k):
    w = w.copy()
    m = np.zeros_like(w)
    v = np.zeros_like(w)
    lengths = np.zeros(k)
    for t, g in enumerate(grads, 1):
        m = beta1 * m + (1 - beta1) * g
        v = beta2 * v + (1 - beta2) * g * g
        if t <= k:
            lengths[t - 1] = np.linalg.norm(lr * m / (np.sqrt(v) + eps))
        m_fair = m = m / (1 - beta1 ** t)
        v_fair = v = v / (1 - beta2 ** t)
        w -= lr * m_fair / (np.sqrt(v_fair) + eps)
    return w, lengths


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep, k = (int(x) for x in data[at:at + 4])
        lr, beta1, beta2, eps = (float(x) for x in data[at + 4:at + 8])
        at += 8
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + R * d], dtype=np.float64).reshape(R, d)
        at += R * d
        final, lengths = train(w, np.tile(rows, (rep, 1)), lr, beta1, beta2, eps, k)
        print(" ".join("%.7f" % x for x in final))
        print(" ".join("%.7f" % x for x in lengths))


main()
