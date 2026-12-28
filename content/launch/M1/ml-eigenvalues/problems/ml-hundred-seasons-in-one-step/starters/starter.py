import sys
import numpy as np


def far_seasons(A, x, ks):
    # TODO: your code here
    return np.zeros(len(ks)), np.zeros((len(ks), len(x)))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        ks = np.array(data[at:at + q], dtype=np.int64)
        at += q
        logs, shapes = far_seasons(A, x, ks)
        for s, y in zip(logs, shapes):
            row = np.round(np.concatenate(([s], y)), 9) + 0.0
            out.append(" ".join("%.9f" % v for v in row))
    print("\n".join(out))


main()
