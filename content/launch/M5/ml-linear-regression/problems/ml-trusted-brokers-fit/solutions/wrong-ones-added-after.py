import sys
import numpy as np


def trusted_fit(X, y, broker, trust):
    A = np.column_stack([np.ones(len(X)), X])
    root = np.sqrt(trust[broker])
    B = np.column_stack([np.ones(len(X)), X * root[:, None]])
    w = np.linalg.lstsq(B, y * root, rcond=None)[0]
    left = y - A @ w
    total = np.bincount(broker, weights=left, minlength=len(trust))
    count = np.bincount(broker, minlength=len(trust))
    return w, total / np.maximum(count, 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        trust = np.array(data[at:at + b], dtype=np.float64)
        at += b
        rows = np.array(data[at:at + n * (d + 2)], dtype=np.float64).reshape(n, d + 2)
        at += n * (d + 2)
        broker = rows[:, 0].astype(np.int64)
        w, push = trusted_fit(rows[:, 1:-1].copy(), rows[:, -1].copy(), broker, trust)
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%.9f" % v for v in push))


main()
