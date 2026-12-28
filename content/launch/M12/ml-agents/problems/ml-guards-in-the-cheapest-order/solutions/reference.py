import sys
import numpy as np


def cheapest_round(teams):
    blocks = []
    passed = 1000000.0
    for tight, cost, stop, catch in teams:
        passed *= np.prod(1 - catch)
        own = []
        for c, s in zip(cost.tolist(), stop.tolist()):
            while own and (tight or s * own[-1][0] >= own[-1][1] * c):
                c0, s0 = own.pop()
                c, s = c0 + (1 - s0) * c, s0 + (1 - s0) * s
            own.append((c, s))
        blocks += own
    c, s = np.array(blocks).T
    order = np.argsort(-s / c, kind="stable")
    c, s = c[order], s[order]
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
