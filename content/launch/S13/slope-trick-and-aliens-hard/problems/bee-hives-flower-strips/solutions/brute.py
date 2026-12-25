import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    now, low, high = data[1:n + 1], data[n + 1:2 * n], data[2 * n:]
    most = max(now + high)
    inf = 10**15
    table = [abs(x - now[0]) for x in range(most + 1)]
    for i in range(1, n):
        new = []
        for y in range(most + 1):
            fits = table[max(0, low[i - 1] - y):max(0, high[i - 1] - y + 1)]
            way = min(fits, default=inf)
            new.append(way + abs(y - now[i]))
        table = new
    best = min(table)
    print(best if best < inf else -1)


main()
