import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    pairs = [(a[i], a[n - 1 - i]) for i in range(n // 2)]
    best = n
    for t in range(2, 2 * m + 1):
        total = 0
        for x, y in pairs:
            if x + y == t:
                continue
            if 1 <= t - x <= m or 1 <= t - y <= m:
                total += 1
            else:
                total += 2
        best = min(best, total)
    print(best)


main()
