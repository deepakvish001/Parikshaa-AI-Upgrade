import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, lo, hi = data[:4]
    a = data[4:4 + n]
    b = data[4 + n:4 + 2 * n]
    prices = []
    for i in range(n):
        for j in range(i + lo, min(n, i + hi + 1)):
            prices.append(a[i] + b[j])
    prices.sort()
    print(*(prices[:K] or [-1]))


main()
