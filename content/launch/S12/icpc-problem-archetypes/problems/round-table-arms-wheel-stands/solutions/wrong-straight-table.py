import sys


def min_minutes(n, k, a):
    # a has n values around a ring. Return the smallest number of minutes.
    if n == 1:
        return a[0]
    busy = min(k, n // 2)
    best = 0
    total = 0
    for i in range(n):
        pair = a[i] + (a[i + 1] if i + 1 < n else 0)
        best = max(best, pair)
        total += a[i]
    return max(best, (total + busy - 1) // busy)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(min_minutes(n, k, a))


main()
