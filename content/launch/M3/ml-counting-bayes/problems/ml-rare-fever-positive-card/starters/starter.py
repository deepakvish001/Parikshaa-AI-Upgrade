import sys
import numpy as np


def after_card(ill, hit, alarm):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        table = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(n, 3)
        at += 3 * n
        red, white = after_card(table[:, 0], table[:, 1], table[:, 2])
        for r, w in zip(red, white):
            out.append("%.6f %.6f" % (r, w))
    print("\n".join(out))


main()
