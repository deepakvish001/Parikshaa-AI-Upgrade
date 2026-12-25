import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, e = data[0], data[1], data[2]
    ways = {h: 1 for h in range(data[3], data[4] + 1)}
    for i in range(1, n):
        low, high = data[3 + 2 * i], data[4 + 2 * i]
        new = {}
        for x in range(low, high + 1):
            total = 0
            for y, count in ways.items():
                if d <= abs(x - y) <= e:
                    total += count
            new[x] = total % 1000000007
        ways = new
    print(sum(ways.values()) % 1000000007)


main()
