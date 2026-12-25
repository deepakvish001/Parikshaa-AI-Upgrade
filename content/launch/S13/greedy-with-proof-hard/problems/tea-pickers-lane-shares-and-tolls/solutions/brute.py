import sys
from itertools import combinations_with_replacement


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    at = 2
    lanes = {}
    for v in range(2, n + 1):
        p, z, t = data[at:at + 3]
        lanes[v] = (p, z, data[at + 3:at + 3 + t])
        at += 3 + t
    ends = [v for v in range(2, n + 1) if all(lanes[u][0] != v for u in lanes)]
    out = []
    for k in range(1, m + 1):
        best = None
        for choice in combinations_with_replacement(ends, k):
            walkers = [0] * (n + 1)
            for v in choice:
                while v != 1:
                    walkers[v] += 1
                    v = lanes[v][0]
            income = 0
            for v in lanes:
                income += sum(lanes[v][2][:walkers[v]]) - walkers[v] * lanes[v][1]
            if best is None or income > best:
                best = income
        out.append(best)
    print(*out)


main()
