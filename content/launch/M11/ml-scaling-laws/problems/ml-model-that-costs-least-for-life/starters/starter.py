import sys
import numpy as np


def cheapest_for_life(E, A, alpha, B, beta, target, T):
    pass


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    rows = np.array(data[1:1 + 7 * t], dtype=np.float64).reshape(t, 7)
    out = cheapest_for_life(*[rows[:, j] for j in range(7)])
    for i in range(t):
        print(" ".join("%.9f" % col[i] for col in out))


main()
