import sys
import numpy as np


def symlog(x):
    return x


def symexp(x):
    return x


def two_hot(y, bins):
    return np.zeros(np.shape(y) + (len(bins),))


def returns(r, c, v, gamma, lam):
    return np.zeros(r.shape)


def update(S, m, e, critic, actor, action, bins, gamma, lam, decay, eta):
    return [0.0] * 6, np.zeros(m.shape)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        n = int(np.prod(shape))
        out = np.array(data[at:at + n], dtype=np.float64).reshape(shape)
        at += n
        return out

    for _ in range(int(data[0])):
        U, B, H, K, A = (int(x) for x in take(5))
        Z, gamma, lam, decay, eta = (float(x) for x in take(5))
        bins = symexp(-Z + 2 * Z * np.arange(K) / (K - 1))
        S = 0.0
        for _ in range(U):
            m, e, critic = take(B, H), take(B, H), take(B, H + 1, K)
            table = take(B, H, A + 1)
            numbers, R = update(S, m, e, critic, table[..., :A], table[..., A].astype(int), bins, gamma, lam, decay, eta)
            S = numbers[0]
            print(" ".join("%.8f" % x for x in numbers))
            print(" ".join("%.8f" % x for x in R[0]))


main()
