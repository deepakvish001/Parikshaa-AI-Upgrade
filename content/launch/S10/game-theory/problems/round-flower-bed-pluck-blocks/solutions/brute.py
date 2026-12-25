import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    sizes = [int(x) for x in data[2:2 + t]]
    ring = data[2 + t]
    start = sum(1 << i for i in range(n) if ring[i] == ".")

    def moves(mask):
        for s in sizes:
            for i in range(n):
                block = 0
                for j in range(s):
                    block |= 1 << ((i + j) % n)
                if mask & block == block:
                    yield mask ^ block

    @lru_cache(maxsize=None)
    def wins(mask):
        return any(not wins(m) for m in moves(mask))

    print(sum(1 for m in moves(start) if not wins(m)))


main()
