import sys
import numpy as np


def guess_noise(x, day, T, A, c):
    return x @ A + day / T * c


def walk_back(x, A, c, betas, noise):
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
        N, D, T = table(3).astype(int).tolist()
        A, c, betas, x, noise = table(D, D), table(D), table(T), table(N, D), table(T, N, D)
        photos, wildest = walk_back(x, A, c, betas, noise)
        for row in photos:
            print(" ".join("%.6f" % v for v in row))
        print(" ".join("%.6f" % v for v in wildest))


main()
