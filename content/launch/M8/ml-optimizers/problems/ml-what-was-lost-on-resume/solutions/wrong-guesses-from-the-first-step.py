import sys
import numpy as np


def what_was_lost(grads, k, w_stop, log, lr, b1, b2, eps):
    m = np.zeros(len(w_stop))
    v = np.zeros(len(w_stop))
    for g in grads[:k]:
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g

    gaps, sizes = [], []
    for code in range(5):
        m2 = np.zeros_like(m) if code in (1, 4) else m
        v2 = np.zeros_like(v) if code in (2, 4) else v
        t = 0 if code in (3, 4) else k
        w = w_stop
        gap = 0.0
        for i, g in enumerate(grads[k:]):
            t += 1
            m2 = b1 * m2 + (1 - b1) * g
            v2 = b2 * v2 + (1 - b2) * g * g
            step = lr * (m2 / (1 - b1 ** t)) / (np.sqrt(v2 / (1 - b2 ** t)) + eps)
            w = w - step
            if i == 0:
                sizes.append(np.linalg.norm(step))
            gap = max(gap, np.abs(w - log[i]).max())
        gaps.append(gap)
    ratio = np.linalg.norm(log[0] - w_stop) / sizes[0]
    code = 0 if abs(ratio - 1) < 0.01 else 1 if ratio < 1 else 2
    return code, sizes[code] / sizes[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, s, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, b1, b2, eps = (float(x) for x in data[at + 3:at + 7])
        at += 7
        size = (k + s + 1 + s) * d
        table = np.array(data[at:at + size], dtype=np.float64).reshape(-1, d)
        at += size
        given = [table[:k + s].copy(), table[k + s].copy(), table[k + s + 1:].copy()]
        before = [a.copy() for a in given]
        code, hop = what_was_lost(given[0], k, given[1], given[2], lr, b1, b2, eps)
        if not all(np.array_equal(a, b) for a, b in zip(before, given)):
            print("an input was changed")
        print(int(code), "%.6f" % hop)


main()
