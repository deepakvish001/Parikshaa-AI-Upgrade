import sys
from math import gcd


def min_minutes(n, k, a):
    total, small, big = 0, a[0], a[0]
    for x in a:
        total += x
        small = min(small, x)
        big = max(big, x)  # viz: read
    if k == n:
        return 0 if small == big else -1
    g = gcd(n, k)
    if total % g:
        return -1
    step = k // g
    rest = total // g * pow(n // g, -1, step) % step if step > 1 else 0
    low = max(big, (total - k * small + n - k - 1) // (n - k))
    target = low
    if (n * target - total) % k:
        return -1
    return (n * target - total) // k  # viz: done


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(min_minutes(n, k, [int(x) for x in data[2:]]))


main()
