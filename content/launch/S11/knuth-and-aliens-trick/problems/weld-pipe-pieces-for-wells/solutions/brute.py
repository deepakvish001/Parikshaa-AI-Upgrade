import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    size = [int(v) for v in data[2:]]
    sys.setrecursionlimit(10000)

    @lru_cache(maxsize=None)
    def one(i, j):
        if i == j:
            return 0
        return min(one(i, k) + one(k + 1, j) for k in range(i, j)) + sum(size[i : j + 1])

    @lru_cache(maxsize=None)
    def many(t, j):
        if t == 1:
            return one(0, j - 1)
        return min(many(t - 1, i) + one(i, j - 1) for i in range(t - 1, j))

    print(many(m, n))


main()
