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
        spread = table[:, :d].std(axis=0)
        spread[spread == 0] = 1
        out = []
        for row in fresh:
            far = np.sum(((table[:, :d] - row) / spread) ** 2, axis=1)
            out.append(int(table[np.argsort(far)[:9], d].mean() > 0.5))
        print(" ".join(map(str, out)))


main()
