import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, h = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:]]
    sys.setrecursionlimit(10000)
    big = 10**18

    @lru_cache(maxsize=None)
    def cost(i, j, left):
        if i == j:
            return 0
        if left == 0:
            return big
        here = sum(w[i : j + 1])
        return min(cost(i, k, left - 1) + cost(k + 1, j, left - 1) + here for k in range(i, j))

    answer = cost(0, n - 1, h)
    print(answer if answer < big else -1)


main()
