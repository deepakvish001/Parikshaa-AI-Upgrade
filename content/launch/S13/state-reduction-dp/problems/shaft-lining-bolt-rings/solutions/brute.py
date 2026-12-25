import sys
from functools import lru_cache


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[:2]
    price = [0] + data[2:2 + k]
    rock = [0] + data[2 + k:]
    sys.setrecursionlimit(10**4)

    @lru_cache(maxsize=None)
    def solve(depth, last):
        if depth == n:
            return 0
        here = rock[depth] if depth > 0 else 0
        options = [price[size] + solve(depth + size, size) for size in range(1, k + 1) if size % last == 0 and depth + size <= n]
        return here + min(options, default=10**15)

    print(solve(0, 1))


main()
