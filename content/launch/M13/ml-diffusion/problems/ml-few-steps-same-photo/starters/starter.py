import sys
import numpy as np


def guess_noise(x, day, T, A, c):
    return x @ A + day / T * c


def few_steps(x, A, c, share, K, eta, noise):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def table(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        N, D, T, K = table(4).astype(int).tolist()
        A, c, share, eta = table(D, D), table(D), table(T), table(N)
        x, noise = table(N, D), table(K, N, D)
        for row in few_steps(x, A, c, share, K, eta, noise):
            print(" ".join("%.6f" % v for v in row))


main()
