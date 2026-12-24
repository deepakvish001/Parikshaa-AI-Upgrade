import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[i:i + 3] for i in range(2, 2 + 3 * m, 3)]
    inside = [False] * (n + 1)
    inside[1] = True
    total = 0
    for _ in range(n - 1):
        best, village = 0, 0
        for u, v, g in roads:
            if inside[u] != inside[v] and g > best:
                best, village = g, v if inside[u] else u
        inside[village] = True
        total += best
    print(total)


main()
