import sys
import numpy as np


def when_decided(R, g, b, U):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L, n, d, V = (int(x) for x in data[at:at + 4])
        at += 4

        def take(*shape):
            nonlocal at
            size = int(np.prod(shape))
            at += size
            return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

        R, g, b, U = take(L + 1, n, d), take(d), take(d), take(V, d)
        desk, curve, shares = when_decided(R, g, b, U)
        for i in range(n):
            print(int(desk[i]))
            print(" ".join("%.6f" % x for x in curve[i]))
            print(" ".join("%.6f" % x for x in shares[i]))


main()
