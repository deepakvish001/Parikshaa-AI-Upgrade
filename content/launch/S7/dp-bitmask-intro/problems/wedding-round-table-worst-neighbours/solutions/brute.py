import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    q = [d[1 + i * n:1 + (i + 1) * n] for i in range(n)]
    best = None
    for rest in itertools.permutations(range(1, n)):
        ring = (0,) + rest
        worst = max(q[ring[i]][ring[(i + 1) % n]] for i in range(n))
        if best is None or worst < best:
            best = worst
    print(best)


import itertools
main()
