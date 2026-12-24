import sys
from functools import lru_cache


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    sizes = data[2:2 + m]
    sys.setrecursionlimit(10000)

    @lru_cache(maxsize=None)
    def wins(left, banned):
        for x in sizes:
            if x != banned and x <= left and not wins(left - x, x):
                return True
        return False

    for x in sizes:
        if x <= n and not wins(n - x, x):
            print(x)
            return
    print(0)


main()
