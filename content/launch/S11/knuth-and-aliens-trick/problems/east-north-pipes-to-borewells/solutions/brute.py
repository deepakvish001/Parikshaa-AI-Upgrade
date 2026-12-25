import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1::2]]
    y = [int(v) for v in data[2::2]]
    sys.setrecursionlimit(10000)

    @lru_cache(maxsize=None)
    def cost(i, j):
        if i == j:
            return 0
        return min(
            cost(i, k) + cost(k + 1, j) + (x[k + 1] - x[i]) + (y[k] - y[j])
            for k in range(i, j)
        )

    print(cost(0, n - 1) + x[0] + y[n - 1])


main()
