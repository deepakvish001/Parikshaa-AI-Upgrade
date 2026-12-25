import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    shops = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    rest = data[2 + 2 * n:]
    roads = [rest[3 * i:3 * i + 3] for i in range(m)]
    big = 10**18
    best = [[big] * 11 for _ in range(n + 1)]
    best[1][10] = 0
    changed = True
    while changed:
        changed = False
        for town in range(1, n + 1):
            r, c = shops[town - 1]
            if r:
                low = min(best[town]) + c
                if low < best[town][r]:
                    best[town][r] = low
                    changed = True
        for u, v, length in roads:
            for x, y in ((u, v), (v, u)):
                for k in range(1, 11):
                    value = best[x][k] + length * k
                    if value < best[y][k]:
                        best[y][k] = value
                        changed = True
    answer = min(best[n])
    print(answer if answer < big else -1)


main()
