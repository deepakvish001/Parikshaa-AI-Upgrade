import sys
from itertools import permutations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, gap = d[:2]
    p = d[2:]
    best, order = -1, None
    for q in permutations(p):
        c = sum(1 for i in range(n) if q[(i + 1) % n] - q[i] >= gap)
        if c > best:
            best, order = c, q
    print(best)
    print(*order)


main()
