import sys


def fare_range(k, j, w):
    rest = list(w)
    w = []
    while rest:
        small = min(rest)
        rest.remove(small)
        w.append(small)
    n = len(w)
    t = n // k
    low = 0
    high = 0
    for i in range(1, t + 1):
        low += w[i * j - 1]  # viz: low
        high += w[n - i * (k - j + 1)]  # viz: high
    return low, high


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, j = d[:3]
    print(*fare_range(k, j, d[3:]))


main()
