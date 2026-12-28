import sys
import numpy as np


def board_losses(prices, sold, k):
    order = np.argsort(prices, kind="stable")
    p, w = prices[order], sold[order]
    n = len(p)
    s0 = np.concatenate(([0], np.cumsum(w)))
    s1 = np.concatenate(([0], np.cumsum(w * p)))
    s2 = np.concatenate(([0], np.cumsum(w * p * p)))
    a, b, c = (s[None, 1:] - s[:-1, None] for s in (s0, s1, s2))
    low = p[:, None]
    run = c - 2 * low * b + low * low * a
    run[np.tril_indices(n, -1)] = 1 << 60
    best = run[0].copy()
    out = [int(best[-1])]
    cuts = [0, n]
    for _ in range(1, k):
        top, where = 0, None
        for x, y in zip(cuts, cuts[1:]):
            for z in range(x + 1, y):
                gain = int(run[x, y - 1] - run[x, z - 1] - run[z, y - 1])
                if gain > top:
                    top, where = gain, z
        if where is not None:
            cuts = sorted(cuts + [where])
        out.append(out[-1] - top)
    return np.array(out, dtype=np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        prices = data[at:at + n].copy()
        sold = data[at + n:at + 2 * n].copy()
        at += 2 * n
        print(*[int(v) for v in board_losses(prices, sold, k)])


main()
