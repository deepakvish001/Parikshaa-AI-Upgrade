import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[:3]
    rows = data[3:]
    cost = [(rows[2 * i], rows[2 * i + 1]) for i in range(n)]
    rows = rows[2 * n:]
    lines = [(rows[3 * i] - 1, rows[3 * i + 1] - 1, rows[3 * i + 2]) for i in range(m + r)]
    best = None
    for teams in product(range(3), repeat=n):
        total = 0
        for (a, b), t in zip(cost, teams):
            total += [0, a, a + b][t]
        for u, v, p in lines[:m]:
            total += p * max(0, 2 - teams[u] - teams[v])
        for u, v, q in lines[m:]:
            total += q * max(0, teams[v] - teams[u])
        if best is None or total < best:
            best = total
    print(best)


main()
