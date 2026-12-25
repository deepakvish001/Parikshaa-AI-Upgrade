import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    need = data[2:2 + n]
    size = data[2 + n:2 + n + m]

    @functools.lru_cache(maxsize=None)
    def go(j, left, last):
        if j == m:
            return 0 if any(left) else 1
        free = [i for i in range(n) if left[i] and not last >> i & 1]
        ways = 0
        for chosen in itertools.combinations(free, size[j]):
            now = list(left)
            for i in chosen:
                now[i] -= 1
            ways += go(j + 1, tuple(now), sum(1 << i for i in chosen))
        return ways % 998244353

    print(go(0, tuple(need), 0))


import functools
import itertools
sys.setrecursionlimit(10000)
main()
