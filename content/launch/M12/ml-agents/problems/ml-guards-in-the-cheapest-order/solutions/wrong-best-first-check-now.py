import sys
import numpy as np


def cheapest_round(teams):
    import heapq
    blocks, keys = [], []
    passed = 1000000.0
    for tight, cost, stop, catch in teams:
        passed *= np.prod(1 - catch)
        own = []
        for c, s in zip(cost.tolist(), stop.tolist()):
            while own and tight:
                c0, s0 = own.pop()
                c, s = c0 + (1 - s0) * c, s0 + (1 - s0) * s
            own.append((c, s))
        keys.append(own)
    heap = [(-own[0][1] / own[0][0], g, 0) for g, own in enumerate(keys)]
    heapq.heapify(heap)
    while heap:
        _, g, i = heapq.heappop(heap)
        blocks.append(keys[g][i])
        if i + 1 < len(keys[g]):
            heapq.heappush(heap, (-keys[g][i + 1][1] / keys[g][i + 1][0], g, i + 1))
    c, s = np.array(blocks).T
    alive = np.concatenate(([1.0], np.cumprod(1 - s)[:-1]))
    return (alive * c).sum(), passed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        g = int(data[at])
        at += 1
        teams = []
        for _ in range(g):
            k, tight = int(data[at]), data[at + 1] == "1"
            at += 2
            rows = np.array(data[at:at + 3 * k], dtype=np.float64).reshape(3, k)
            at += 3 * k
            teams.append((tight, rows[0], rows[1], rows[2]))
        print("%.6f %.6f" % cheapest_round(teams))


main()
