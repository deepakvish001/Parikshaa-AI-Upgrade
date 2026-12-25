import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, start, low, high = data[:5]
    delta = data[5:]
    results = []
    for first in range(n - k + 1):
        rating = start
        for i in range(n):
            if not first <= i < first + k:
                rating = min(high, max(low, rating + delta[i]))
        results.append((-rating, first + 1))
    rating, first = min(results)
    print(-rating, first)


main()
