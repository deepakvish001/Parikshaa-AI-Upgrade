import sys
import numpy as np


def noisy_draws(scores, u, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        u = np.array(data[at:at + n * d], dtype=np.float64).reshape(d, n)
        at += n * d
        picks, gap = noisy_draws(scores, u, k)
        for row in picks:
            out.append(" ".join(str(int(x)) for x in row))
        out.append("%.6f" % gap)
    print("\n".join(out))


main()
