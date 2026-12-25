import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[:2]
    gain = data[2:n + 2]
    road = [[None] * n for _ in range(n)]
    for i in range(1, n):
        p, t = data[n + 2 * i:n + 2 * i + 2]
        road[i][p - 1] = road[p - 1][i] = t
    worth = {}
    for a in range(n):
        for b in range(a):
            ways = [road[a][b]] if road[a][b] is not None else []
            ways += [road[a][m] + road[m][b] for m in range(n) if road[a][m] is not None and road[m][b] is not None]
            if ways:
                worth[a, b] = gain[a] + gain[b] - min(ways)
    best = {0: 0}
    for _ in range(k):
        after = {}
        for farms, value in best.items():
            for (a, b), w in worth.items():
                both = 1 << a | 1 << b
                if farms & both == 0 and after.get(farms | both, -10**18) < value + w:
                    after[farms | both] = value + w
        best = after
    print(max(best.values()))


main()
