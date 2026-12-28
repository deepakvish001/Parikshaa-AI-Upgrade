import sys
import numpy as np


def group_answers(x, w, u, limit):
    n, k = len(x), len(u)
    return np.zeros(k, dtype=int), np.zeros(n, dtype=int), np.zeros((k, x.shape[1])), 0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, limit = (int(v) for v in data[at:at + 4])
        at += 4
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        w = np.array(data[at:at + n], dtype=np.int64)
        at += n
        u = np.array(data[at:at + k], dtype=np.float64)
        at += k
        drawn, picks, centres, rounds, spread = group_answers(x, w, u, limit)
        print(*np.asarray(drawn).tolist())
        print(*np.asarray(picks).tolist())
        for row in np.asarray(centres).tolist():
            print(" ".join("%.6f" % v for v in row))
        print("%d %.6f" % (rounds, spread))


main()
