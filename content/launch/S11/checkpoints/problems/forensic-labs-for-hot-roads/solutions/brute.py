import sys
from itertools import combinations


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    far = 10**10
    hot = [[0 if i == j else far for j in range(n)] for i in range(n)]
    for _ in range(m):
        x, y, w = next(data) - 1, next(data) - 1, next(data)
        if x != y:
            hot[x][y] = hot[y][x] = min(hot[x][y], w)
    for t in range(n):
        for i in range(n):
            for j in range(n):
                via = max(hot[i][t], hot[t][j])
                if via < hot[i][j]:
                    hot[i][j] = via
    out = []
    for k in range(1, n + 1):
        out.append(min(sum(min(hot[x][c] for c in labs) for x in range(n)) for labs in combinations(range(n), k)))
    print(*out)


main()
