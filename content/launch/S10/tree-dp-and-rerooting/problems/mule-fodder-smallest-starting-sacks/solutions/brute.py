import sys
from functools import lru_cache


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    gift = d[1:n + 1]
    par = [-1] + [x - 1 for x in d[n + 1:2 * n]]
    eat = [0] + d[2 * n:3 * n - 1]
    full = (1 << n) - 1

    @lru_cache(maxsize=None)
    def need(at, seen):
        new = [c for c in range(1, n) if par[c] == at and not seen >> c & 1]
        if new:
            return min(eat[c] + max(0, need(c, seen | 1 << c) - gift[c]) for c in new)
        if at == 0:
            return 0
        return eat[at] + need(par[at], seen)

    print(max(0, need(0, 1) - gift[0]))


main()
