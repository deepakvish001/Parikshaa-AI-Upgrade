import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    s = [d[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    rest = d[2 + n * n:]
    rules = [(rest[2 * i] - 1, rest[2 * i + 1] - 1) for i in range(m)]
    best = -1
    for order in itertools.permutations(range(n)):
        day = {p: i for i, p in enumerate(order)}
        if all(day[a] < day[b] for a, b in rules):
            best = max(best, sum(s[p][i] for i, p in enumerate(order)))
    print(best)


import itertools
main()
