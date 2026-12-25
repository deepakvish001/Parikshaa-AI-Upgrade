import sys
import math


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    left = [(i + 1, d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    last = 0
    for _ in range(k):
        options = []
        for i in range(len(left)):
            a, b, c = left[i - 1], left[i], left[(i + 1) % len(left)]
            area = abs((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]))
            options.append((area, b[0], i))
        _, last, where = min(options)
        del left[where]
    twice = 0
    edge = 0
    for i in range(len(left)):
        a, b = left[i - 1], left[i]
        twice += a[1] * b[2] - a[2] * b[1]
        edge += math.gcd(b[1] - a[1], b[2] - a[2])
    print(last, (abs(twice) - edge) // 2 + 1)


main()
