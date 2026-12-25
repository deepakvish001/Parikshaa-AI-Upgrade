import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, limit = data[:3]
    a = data[3:3 + n]
    d = data[3 + n:]
    best = 0
    for i in range(n):
        seen = {}
        total = 0
        for j in range(i, n):
            seen[a[j]] = seen.get(a[j], 0) + 1
            total += d[j]
            if seen[a[j]] > c or total > limit:
                break
            best = max(best, j - i + 1)
    print(best)


main()
