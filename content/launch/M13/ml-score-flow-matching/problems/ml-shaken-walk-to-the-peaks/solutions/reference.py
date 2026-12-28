import sys
import numpy as np


def shaken_walk(X, w, M, var, sigmas, eps, Z):
    d = X.shape[1]

    def look(x, sg):
        # the chance of each place for each grain, and the arrow
        c = var + sg ** 2
        to = M[None] - x[:, None]
        logs = np.log(w) - 0.5 * d * np.log(c) - (to ** 2).sum(axis=2) / (2 * c)
        r = np.exp(logs - logs.max(axis=1, keepdims=True))
        r /= r.sum(axis=1, keepdims=True)
        return r, ((r / c)[:, :, None] * to).sum(axis=1)

    x = X.copy()
    for sg, noise in zip(sigmas, Z):
        a = eps * sg ** 2 / sigmas[-1] ** 2
        for z in noise:
            x = x + a / 2 * look(x, sg)[1] + np.sqrt(a) * z
    return x, look(x, 0.0)[0].mean(axis=0)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, d, K, L, T = [int(v) for v in data[at:at + 5]]
        eps = float(data[at + 5])
        at += 6
        w, var, sigmas = take(K), take(K), take(L)
        M, X, Z = take(K, d), take(n, d), take(L, T, n, d)
        last, share = shaken_walk(X, w, M, var, sigmas, eps, Z)
        for x in last:
            print(" ".join("%.6f" % v for v in x))
        print(" ".join("%.6f" % v for v in share))


main()
