import sys
import numpy as np


def rising_tree(x, g, h, up, lam, gamma, depth, new_x):
    # TODO: your code here
    return 1, np.zeros(len(new_x))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(v) for v in data[at:at + 3])
        lam, gamma, depth = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        up = data[at:at + d].astype(np.int64)
        at += d
        table = data[at:at + n * (d + 2)].reshape(n, d + 2).astype(np.int64)
        at += n * (d + 2)
        new_x = data[at:at + q * d].reshape(q, d).astype(np.int64)
        at += q * d
        leaves, answer = rising_tree(table[:, :d], table[:, d], table[:, d + 1], up, lam, gamma, depth, new_x)
        print(leaves)
        print(" ".join("%.6f" % v for v in answer))


main()
