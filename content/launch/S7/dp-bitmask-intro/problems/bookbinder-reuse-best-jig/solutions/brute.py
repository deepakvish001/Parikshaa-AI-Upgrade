import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    take = d[1:1 + n]
    s = [d[1 + n + j * n:1 + n + (j + 1) * n] for j in range(n)]
    best = None
    for order in itertools.permutations(range(n)):
        total = 0
        for k, i in enumerate(order):
            total += take[i] - max([s[j][i] for j in order[:k]], default=0)
        if best is None or total < best:
            best = total
    print(best)


import itertools
main()
