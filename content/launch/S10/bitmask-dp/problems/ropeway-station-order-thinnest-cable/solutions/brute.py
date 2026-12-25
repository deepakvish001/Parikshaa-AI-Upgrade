import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    groups = []
    for i in range(m):
        s = data[2 + 2 * i]
        groups.append(([v for v in range(n) if s[v] == "1"], int(data[3 + 2 * i])))
    best = None
    for order in itertools.permutations(range(n)):
        where = [0] * n
        for position, village in enumerate(order):
            where[village] = position
        spans = [(min(where[v] for v in vs), max(where[v] for v in vs), c) for vs, c in groups]
        worst = 0
        for cut in range(n - 1):
            worst = max(worst, sum(c for low, high, c in spans if low <= cut < high))
        if best is None or worst < best:
            best = worst
    print(best)


import itertools

main()
