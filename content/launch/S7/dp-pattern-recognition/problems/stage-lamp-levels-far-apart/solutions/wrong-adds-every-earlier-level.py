import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    mod = 1000000007
    ways = {v: 1 for v in range(data[2], data[3] + 1)}
    for i in range(1, n):
        cur = {}
        for v in range(data[2 + 2 * i], data[3 + 2 * i] + 1):
            total = 0
            for u, count in ways.items():
                if abs(u - v) >= d:
                    total += count
            cur[v] = total % mod
        ways = cur
    print(sum(ways.values()) % mod)


main()
