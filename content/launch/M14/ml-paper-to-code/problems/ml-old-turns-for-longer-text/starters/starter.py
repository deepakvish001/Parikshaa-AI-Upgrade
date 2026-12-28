import sys
import numpy as np


def new_speeds(d, L, N, base, alpha, beta):
    return np.ones(d // 2), 1.0


def turn(x, pos, speeds):
    return x.copy()


def attend(Q, K, V, pos, speeds, c):
    return np.zeros((len(Q), len(Q))), np.zeros(V.shape)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, d, m, L, N = map(int, data[at:at + 5])
        base, alpha, beta = map(float, data[at + 5:at + 8])
        at += 8
        pos, Q, K, V = take(n), take(n, d), take(n, d), take(n, m)
        speeds, c = new_speeds(d, L, N, base, alpha, beta)
        weights, out = attend(Q, K, V, pos, speeds, c)
        safe = np.where(weights > 0, weights, 1.0)
        entropy = -(safe * np.log(safe)).sum(axis=1).mean()
        stretch = base ** (-2.0 * np.arange(d // 2) / d) / speeds
        print(" ".join("%.8f" % v for v in stretch))
        print("%.8f %.8f" % (c, entropy))
        for row in out:
            print(" ".join("%.8f" % v for v in row))


main()
