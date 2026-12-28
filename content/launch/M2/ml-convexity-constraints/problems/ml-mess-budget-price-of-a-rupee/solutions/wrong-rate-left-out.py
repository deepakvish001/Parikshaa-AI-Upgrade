import sys
import numpy as np


def split_budget(a, c, w, B):
    extra = B - c @ a
    ease = c @ (c / w)
    mu = 2 * extra / ease
    x = a + extra / (w * (c / w).sum())
    return x, mu, w @ (x - a) ** 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, B = int(data[at]), float(data[at + 1])
        at += 2
        a, c, w = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(3, n)
        at += 3 * n
        x, price, complaint = split_budget(a, c, w, B)
        print(" ".join("%.9f" % v for v in x))
        print("%.9f %.9f" % (price, complaint))


main()
