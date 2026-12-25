import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, x, y = data[:4]
    a = sorted(data[4:4 + n])
    b = sorted(data[4 + n:])
    best = -1
    for i in range(n - x + 1):
        for j in range(m - y + 1):
            span = max(a[i + x - 1], b[j + y - 1]) - min(a[i], b[j])
            if best < 0 or span < best:
                best = span
    print(best)


main()
