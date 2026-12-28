import sys
import numpy as np


def fill_corner(photo, known, beta, J, R, guess, noise):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        T, J, R, B, D, M = (int(v) for v in data[at:at + 6])
        at += 6
        beta, photo, known, A, b = take(T), take(D), take(D) == 1, take(D, D), take(D)
        guess = lambda x, day: x @ A.T + day / T * b
        x, asked = fill_corner(photo, known, beta, J, R, guess, take(M, B, D))
        print(asked)
        for row in x.tolist():
            print(" ".join("%.6f" % v for v in row))


main()
