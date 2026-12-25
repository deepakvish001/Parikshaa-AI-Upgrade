import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, total = data[:4]
    roads = [(data[4 + 2 * i] - 1, data[5 + 2 * i] - 1) for i in range(m)]
    at = 4 + 2 * m
    dark = {(data[at + 2 * i], data[at + 2 * i + 1] - 1) for i in range(k)}
    ways = [0] * n
    ways[0] = 1
    for minute in range(1, total + 1):
        new = [0] * n
        for u, v in roads:
            new[v] += ways[u]
        for x in range(n):
            new[x] = 0 if (minute, x) in dark else new[x] % 1000000007
        ways = new
    print(sum(ways) % 1000000007)


main()
