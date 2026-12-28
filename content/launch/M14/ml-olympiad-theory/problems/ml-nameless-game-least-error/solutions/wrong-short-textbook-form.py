import sys
import numpy as np


def error_facts(N):
    K = len(N)
    total = N.sum()
    games = N.sum(axis=0)
    err = 1.0 - N.max(axis=0).sum() / total
    share = np.divide(N, games, out=np.ones_like(N), where=N > 0)
    H = max(0.0, -(N * np.log2(share)).sum() / total)

    def most(e):
        if e <= 0:
            return 0.0
        return -e * np.log2(e) - (1 - e) * np.log2(1 - e) + e * np.log2(K - 1)

    a, b = 0.0, 1.0 - 1.0 / K
    for _ in range(60):
        mid = (a + b) / 2
        if most(mid) < H:
            a = mid
        else:
            b = mid
    a = max(0.0, (H - 1) / np.log2(K))
    m = np.arange(1, K + 1)
    return H, err, a, np.interp(H, np.log2(m), 1 - 1 / m)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        K, R = int(data[at]), int(data[at + 1])
        at += 2
        N = data[at:at + K * R].reshape(K, R).copy()
        at += K * R
        print("%.7f %.7f %.7f %.7f" % error_facts(N))


main()
