import sys
import numpy as np


def best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget):
    q, n = cheap.shape
    rows = np.arange(q)[:, None]
    goal = right[:, None]
    by_cheap = np.argsort(-cheap, axis=1, kind="stable")
    best = None
    for a in firsts:
        if base + mid_cost * a > budget:
            continue
        first = np.sort(by_cheap[:, :a], axis=1)
        by_middle = first[rows, np.argsort(-middle[rows, first], axis=1, kind="stable")]
        for b in seconds:
            time = base + mid_cost * a + heavy_cost * b
            if b < show or b > a or time > budget:
                continue
            left = by_middle[:, :b]
            score, mine = heavy[rows, left], heavy[rows, goal]
            beaten = ((score > mine) | ((score == mine) & (left < goal))).sum(axis=1)
            hits = int(((left == goal).any(axis=1) & (beaten < show)).sum())
            here = (-a, -b, a, b, hits, time)
            if best is None or here < best:
                best = here
    if best is None:
        return 0, 0, 0.0, 0
    return best[2], best[3], best[4] / q, best[5]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, n, x, y, show, base, mid_cost, heavy_cost, budget = (int(v) for v in data[at:at + 9])
        at += 9
        firsts = [int(v) for v in data[at:at + x]]
        seconds = [int(v) for v in data[at + x:at + x + y]]
        right = data[at + x + y:at + x + y + q]
        at += x + y + q
        cheap, middle, heavy = data[at:at + 3 * q * n].reshape(3, q, n)
        at += 3 * q * n
        a, b, recall, time = best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget)
        print("%d %d %.6f %d" % (a, b, recall, time))


main()
