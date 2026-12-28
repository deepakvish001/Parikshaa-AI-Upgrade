import sys
import numpy as np


def blame(x, gamma, beta, eps, grad_y):
    gap = x - x.mean(axis=0)
    root = np.sqrt(np.mean(gap * gap, axis=0) + eps)
    z = gap / root
    grad_gamma = np.sum(grad_y * z, axis=0)
    grad_beta = np.sum(grad_y, axis=0)
    grad_z = grad_y * gamma
    through_mean = grad_z.mean(axis=0)
    var = np.mean(gap * gap, axis=0)
    through_var = np.mean(grad_z * z, axis=0) * z * (var + eps) / np.where(var > 0, var, 1.0)
    grad_x = (grad_z - through_mean - through_var) / root
    return grad_x, grad_gamma, grad_beta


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
