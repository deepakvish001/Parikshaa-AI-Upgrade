import sys
import numpy as np


def blame(x, gamma, beta, eps, grad_y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    out = []
    for _ in range(int(data[0])):
        n, d, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gamma, beta = take(d), take(d)
        x, grad_y = take(n, d), take(n, d)
        grad_x, grad_gamma, grad_beta = blame(x, gamma, beta, eps, grad_y)
        for row in [grad_gamma, grad_beta] + list(grad_x):
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
