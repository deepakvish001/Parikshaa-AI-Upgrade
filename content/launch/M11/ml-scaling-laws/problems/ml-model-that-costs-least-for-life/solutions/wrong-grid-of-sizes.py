import sys
import numpy as np


def cheapest_for_life(E, A, alpha, B, beta, target, T):
    K = target - E

    def rest(u):
        return K - A * np.exp(-alpha * u)

    def cost(u):
        r = rest(u)
        d = (B / r) ** (1 / beta)
        n = np.exp(u)
        return 6 * n * d + 2 * n * T, 6 * n * d, d

    lo = np.log(A / K) / alpha
    hi = np.log(A * (alpha + beta) / (beta * K)) / alpha
    u0 = hi.copy()
    with np.errstate(over="ignore", invalid="ignore", divide="ignore"):
        for _ in range(200):
            mid = (lo + hi) / 2
            r = rest(mid)
            d = (B / r) ** (1 / beta)
            q = alpha * A * np.exp(-alpha * mid) / (beta * r)
            slope = 6 * d * (1 - q) + 2 * T
            up = slope > 0
            hi = np.where(up, mid, hi)
            lo = np.where(up, lo, mid)
    grid = lo[:, None] + (u0 - lo)[:, None] * np.linspace(0.001, 3.0, 400)[None, :]
    with np.errstate(over="ignore", invalid="ignore", divide="ignore"):
        r = K[:, None] - A[:, None] * np.exp(-alpha[:, None] * grid)
        dd = (B[:, None] / r) ** (1 / beta[:, None])
        cc = np.exp(grid) * (6 * dd + 2 * T[:, None])
    cc = np.where(r > 0, cc, np.inf)
    u = grid[np.arange(len(K)), np.argmin(cc, axis=1)]
    total, train, d = cost(u)
    total0 = cost(u0)[0]
    return u / np.log(10), np.log10(d), np.log10(total), train / total, total0 / total - 1


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    rows = np.array(data[1:1 + 7 * t], dtype=np.float64).reshape(t, 7)
    out = cheapest_for_life(*[rows[:, j] for j in range(7)])
    for i in range(t):
        print(" ".join("%.9f" % col[i] for col in out))


main()
