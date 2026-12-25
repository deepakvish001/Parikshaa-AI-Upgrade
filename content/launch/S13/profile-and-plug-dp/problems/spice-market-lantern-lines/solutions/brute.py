import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cost = [data[2 + i * m:2 + i * m + m] for i in range(n)]
    stalls = [(i, j) for i in range(n) for j in range(m) if cost[i][j]]
    best = sum(cost[i][j] for i, j in stalls)
    for pick in range(1 << len(stalls)):
        price = 0
        lit = set()
        for k, (i, j) in enumerate(stalls):
            if pick >> k & 1:
                price += cost[i][j]
                for di, dj in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                    x, y = i, j
                    while 0 <= x < n and 0 <= y < m and cost[x][y]:
                        lit.add((x, y))
                        x += di
                        y += dj
        if len(lit) == len(stalls):
            best = min(best, price)
    print(best)


main()
