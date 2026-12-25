import sys
from functools import lru_cache


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, a = v[0], v[1:]
    best = 0
    for t in range(min(a[0], a[-1]) + 1):
        @lru_cache(maxsize=None)
        def go(i, used):
            if i == n - 1:
                return 0
            room = a[i + 1] - (t if i + 1 == n - 1 else 0)
            return max(x + go(i + 1, x) for x in range(min(a[i] - used, room) + 1))

        best = max(best, t + go(0, t))
    print(best)


main()
