import sys
import numpy as np


def guess_sweetness(light, sweet, fresh):
    # TODO: your code here
    return np.zeros(len(fresh))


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
        guess = guess_sweetness(table[:, :d].copy(), table[:, d].copy(), fresh)
        print(" ".join("%.4f" % v for v in guess))


main()
