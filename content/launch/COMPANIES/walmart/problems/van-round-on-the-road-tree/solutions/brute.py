import sys


def main():
    from itertools import permutations
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    up = data[2:n + 1]
    ln = data[n + 1:2 * n]
    inf = 10**18
    far = [[0 if i == j else inf for j in range(n)] for i in range(n)]
    for i in range(n - 1):
        a, b = i + 1, up[i] - 1
        far[a][b] = far[b][a] = ln[i]
    for m in range(n):
        for i in range(n):
            for j in range(n):
                if far[i][m] + far[m][j] < far[i][j]:
                    far[i][j] = far[i][m] + far[m][j]
    at = 2 * n
    for _ in range(q):
        s, k = data[at] - 1, data[at + 1]
        stops = sorted({x - 1 for x in data[at + 2:at + 2 + k]})
        at += 2 + k
        best = None
        for order in permutations(stops):
            here, total = s, 0
            for x in order:
                total += far[here][x]
                here = x
            if best is None or total < best:
                best = total
        print(best)


main()
