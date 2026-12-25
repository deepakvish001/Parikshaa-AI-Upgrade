import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, l, m, r, g, h = data[:6]
    a = data[6:]
    later = [0] * (n + r + h + 2)
    for s in range(n - 1, -1, -1):
        best = later[s + 1]
        total = 0
        for length in range(1, min(r, n - s) + 1):
            total += a[s + length - 1]
            if length >= l:
                rest = g if length <= m else h
                best = max(best, total + later[s + length + rest])
        later[s] = best
    print(later[0])


main()
