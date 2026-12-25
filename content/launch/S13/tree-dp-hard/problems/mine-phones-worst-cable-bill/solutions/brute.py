import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = [0] + data[2:2 + n]
    dist = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(2, n + 1):
        p, w = data[2 + n + 2 * (i - 2)], data[3 + n + 2 * (i - 2)]
        for j in range(1, i):
            dist[i][j] = dist[j][i] = dist[p][j] + w

    def longest(rest):
        if not rest:
            return 0
        x = rest[0]
        return max(dist[x][rest[i]] + longest(rest[1:i] + rest[i + 1:]) for i in range(1, len(rest)))

    print(max(sum(a[x] for x in s) - longest(s) for s in combinations(range(1, n + 1), 2 * m)))


main()
