import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    dist = [[10**18] * n for _ in range(n)]
    for i in range(n):
        dist[i][i] = 0
    for i in range(1, n):
        p, w = int(data[2 * i]) - 1, int(data[2 * i + 1])
        dist[i][p] = dist[p][i] = w
    for k in range(n):
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])

    @lru_cache(maxsize=None)
    def best(used, left):
        if left == 0:
            return 0
        free = [i for i in range(n) if not used >> i & 1]
        if len(free) < 2 * left:
            return 10**18
        a = free[0]
        result = best(used | 1 << a, left)
        for b in free[1:]:
            result = min(result, dist[a][b] + best(used | 1 << a | 1 << b, left - 1))
        return result

    print(best(0, m))


main()
