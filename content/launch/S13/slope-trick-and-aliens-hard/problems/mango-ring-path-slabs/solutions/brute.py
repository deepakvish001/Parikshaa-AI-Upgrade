import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    height, gap = data[1:n + 1], data[n + 1:]
    first, last = min(height), max(height)
    inf = 10**15
    best = inf
    for start in range(first, last + 1):
        table = {start: abs(start - height[0])}
        for i in range(1, n):
            new = {}
            for x in range(first, last + 1):
                way = min((c for y, c in table.items() if abs(x - y) <= gap[i - 1]), default=inf)
                if way < inf:
                    new[x] = way + abs(x - height[i])
            table = new
        for x, c in table.items():
            if abs(x - start) <= gap[n - 1]:
                best = min(best, c)
    print(best)


main()
