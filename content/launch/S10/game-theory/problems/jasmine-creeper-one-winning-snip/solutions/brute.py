import sys
from functools import lru_cache


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    parent = [0, 0] + data[1:]
    under = [0] * (n + 1)
    for v in range(n, 0, -1):
        under[v] |= 1 << v
        if v > 1:
            under[parent[v]] |= under[v]

    def moves(mask):
        for v in range(2, n + 1):
            if mask >> v & 1:
                yield v, mask & ~under[v]

    @lru_cache(maxsize=None)
    def wins(mask):
        return any(not wins(m) for _, m in moves(mask))

    good = [v for v, m in moves(under[1]) if not wins(m)]
    print(len(good), min(good, default=0))


main()
