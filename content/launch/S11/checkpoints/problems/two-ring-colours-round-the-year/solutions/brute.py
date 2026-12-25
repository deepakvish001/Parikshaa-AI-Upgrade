import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    days = []
    for i in range(n):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        if a <= b:
            days.append(set(range(a, b + 1)))
        else:
            days.append(set(range(a, D + 1)) | set(range(1, b + 1)))
    pairs = [(i, j) for i in range(n) for j in range(i + 1, n) if days[i] & days[j]]
    ways = 0
    for mask in range(1 << n):
        if all((mask >> i & 1) != (mask >> j & 1) for i, j in pairs):
            ways += 1
    print(ways % 1000000007)


main()
