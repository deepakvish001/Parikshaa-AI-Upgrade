import sys
import numpy as np


def latent_answers(C, WK, WV, H, Q, seen):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, r, H, d, e, m = (int(x) for x in data[at:at + 6])
        at += 6
        C, WK, WV, Q = table(n, r), table(r, H * d), table(r, H * e), table(m, H * d)
        seen = np.array(data[at:at + m], dtype=np.int64)
        at += m
        out = latent_answers(C, WK, WV, H, Q, seen)
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
