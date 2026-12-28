import sys
import numpy as np


def where_it_lands(n, B, i, p):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, B, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        pairs = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        cdf, mean = where_it_lands(n, B, pairs[:, 0], pairs[:, 1])
        out += ["%.9f %.9f" % (a, b) for a, b in zip(cdf, mean)]
    print("\n".join(out))


main()
