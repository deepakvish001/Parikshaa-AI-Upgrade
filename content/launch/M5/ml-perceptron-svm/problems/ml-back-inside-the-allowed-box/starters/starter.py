import sys
import numpy as np


def settle(v, c, C, y, B):
    # TODO: return the best amounts
    return np.clip(v, 0, C)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, B = int(data[at]), float(data[at + 1])
        at += 2
        table = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        a = settle(table[:, 0].copy(), table[:, 1].copy(), table[:, 2].copy(), table[:, 3].copy(), B)
        print(" ".join("%.9f" % (x + 0.0) for x in a))


main()
