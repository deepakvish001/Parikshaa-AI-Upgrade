import sys
import numpy as np


def around_the_peg(p, q, r, R):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    n = int(data[0])
    p, q, r, R = data[1:1 + 4 * n].reshape(n, 4).T
    high, low, turn = around_the_peg(p, q, r, R)
    print("\n".join("%.6f %.6f %.6f" % row for row in zip(high, low, turn)))


main()
