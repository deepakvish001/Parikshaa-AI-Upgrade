import sys
from itertools import permutations


def main():
    n, d = map(int, sys.stdin.read().split())
    out = [0] * (n + 1)
    for tents in permutations(range(n)):
        bad = sum(1 for i, t in enumerate(tents) if t == i or t == (i + d) % n)
        out[bad] += 1
    print(*[x % 998244353 for x in out])


main()
