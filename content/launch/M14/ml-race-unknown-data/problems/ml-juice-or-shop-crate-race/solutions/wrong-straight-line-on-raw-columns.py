import sys
import numpy as np


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        fresh = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        mean, spread = table[:, :d].mean(axis=0), table[:, :d].std(axis=0)
        spread[spread == 0] = 1
        a = np.hstack([(table[:, :d] - mean) / spread, np.ones((n, 1))])
        b = np.hstack([(fresh - mean) / spread, np.ones((m, 1))])
        w = np.linalg.lstsq(a, 2 * table[:, d] - 1, rcond=None)[0]
        print(" ".join(str(int(v)) for v in b @ w > 0))


main()
