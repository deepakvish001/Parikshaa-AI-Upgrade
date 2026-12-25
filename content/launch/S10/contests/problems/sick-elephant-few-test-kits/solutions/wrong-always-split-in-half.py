import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, m, kits = int(data[0]), int(data[1]), int(data[2])
    trays = [int(row[::-1], 2) for row in data[3:3 + m]]

    @lru_cache(maxsize=None)
    def need(s, left):
        if s & (s - 1) == 0:
            return 0
        if left == 0:
            return 99
        options = [(max(bin(s & t).count("1"), bin(s & ~t).count("1")), s & t) for t in trays if s & t and s & ~t]
        if not options:
            return 99
        a = min(options)[1]
        return min(99, 1 + max(need(a, left - 1), need(s ^ a, left)))

    result = need((1 << n) - 1, kits)
    print(-1 if result >= 99 else result)


main()
