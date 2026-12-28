import sys
import numpy as np


def name_plants(X, y, K, floor, Q):
    return np.zeros(len(Q), dtype=int), np.zeros(len(Q))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, D, K, m = [int(x) for x in data[at:at + 4]]
        floor = float(data[at + 4])
        at += 5
        rows = np.array(data[at:at + n * (D + 1)], dtype=np.float64).reshape(n, D + 1)
        at += n * (D + 1)
        Q = np.array(data[at:at + m * D], dtype=np.float64).reshape(m, D)
        at += m * D
        pick, score = name_plants(rows[:, 1:], rows[:, 0].astype(np.int64), K, floor, Q)
        for c, s in zip(pick, score):
            out.append("%d %.8f" % (c, s))
    print("\n".join(out))


main()
