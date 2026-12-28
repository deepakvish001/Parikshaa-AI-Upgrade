import sys
import numpy as np


def best_spots(a, w, c, lam, lo, hi):
    total = float(w.sum())
    mean = float((w * a).sum()) / total if total > 0 else 0.0
    rest = float((w * (a - mean) ** 2).sum())
    kink = np.clip(c, lo, hi)
    shift = lam / (2 * total) if total > 0 else np.zeros(len(c))
    left = np.clip(mean + shift, lo, kink)
    right = np.clip(mean - shift, kink, hi)
    spots = np.stack([lo, left, kink, right, hi])
    costs = rest + total * (spots - mean) ** 2 + lam * np.abs(spots - c)
    free = np.stack([np.minimum(mean + shift, c), c, np.maximum(mean - shift, c)])
    value = total * (free - mean) ** 2 + lam * np.abs(free - c)
    best = free[np.argmin(value, axis=0), np.arange(len(c))]
    spots = np.stack([np.clip(best, lo, hi)] * 2)
    costs = rest + total * (spots - mean) ** 2 + lam * np.abs(spots - c)
    pick = np.argmin(costs, axis=0)
    at = np.arange(len(c))
    return spots[pick, at], costs[pick, at]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        a = np.array(data[at:at + n], dtype=np.float64)
        w = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        offers = np.array(data[at:at + 4 * q], dtype=np.float64).reshape(q, 4)
        at += 4 * q
        x, value = best_spots(a, w, *(offers[:, j].copy() for j in range(4)))
        out += ["%.9f %.6f" % p for p in zip(x, value)]
    print("\n".join(out))


main()
