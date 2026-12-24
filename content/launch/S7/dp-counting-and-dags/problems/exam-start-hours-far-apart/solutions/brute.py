import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h, g = data[:3]
    prev = {x: 1 for x in range(data[3], data[4] + 1)}
    for i in range(1, n):
        cur = {}
        for x in range(data[3 + 2 * i], data[4 + 2 * i] + 1):
            total = 0
            for y, ways in prev.items():
                if abs(x - y) >= g:
                    total += ways
            cur[x] = total % 1000000007
        prev = cur
    print(sum(prev.values()) % 1000000007)


main()
