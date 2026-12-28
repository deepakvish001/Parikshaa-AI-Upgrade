import sys
import numpy as np


def look(x, sigma, W, b, c):
    """The network: the unit noise it sees in each row of x at level sigma."""
    return np.tanh(x @ W + b + sigma * c)


def three_walks(x, sigmas, noise, W, b, c):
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
        n, d, m = (int(v) for v in take(3))
        sigmas = take(m + 1)
        x, W, b, c = take(n, d), take(d, d), take(d), take(d)
        noise = take(m, n, d)
        *ends, calls = three_walks(x, sigmas, noise, W, b, c)
        for end in ends:
            for row in end:
                print(" ".join("%.6f" % v for v in row))
        print(*calls)


main()
