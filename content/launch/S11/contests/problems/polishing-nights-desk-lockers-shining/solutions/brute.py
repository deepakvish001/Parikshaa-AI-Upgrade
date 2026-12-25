import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    first = [m + 1] * (n + 1)
    for i in range(m):
        l, r = data[3 + 2 * i], data[4 + 2 * i]
        for x in range(l, r + 1):
            if first[x] > m:
                first[x] = i + 1
    at = 3 + 2 * m
    for j in range(q):
        a, b, k = data[at + 3 * j:at + 3 * j + 3]
        night = sorted(first[a:b + 1])[k - 1]
        print(night if night <= m else -1)


main()
