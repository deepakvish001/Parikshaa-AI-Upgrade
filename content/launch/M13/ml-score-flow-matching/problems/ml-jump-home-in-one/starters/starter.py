import sys
import numpy as np


def guess(x, sigma, eps, a, W, b):
    """The cheap network: its try at the home of each row of x at level sigma."""
    keep = a ** 2 / ((sigma - eps) ** 2 + a ** 2)
    add = a * (sigma - eps) / np.sqrt(a ** 2 + sigma ** 2)
    return keep * x + add * np.tanh(x @ W + b)


def jump_home(mu, S, eps, levels, X, noise, a, W, b):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        n, d, m, eps, a = take(5)
        n, d, m = int(n), int(d), int(m)
        levels, mu, S = take(m), take(d), take(d, d)
        X, W, b = take(n, d), take(d, d), take(d)
        noise = take(m - 1, n, d)
        home, final, worst = jump_home(mu, S, float(eps), levels, X, noise, float(a), W, b)
        for row in np.concatenate([home, final]):
            print(" ".join("%.6f" % v for v in row))
        print("%.6f" % worst)


main()
