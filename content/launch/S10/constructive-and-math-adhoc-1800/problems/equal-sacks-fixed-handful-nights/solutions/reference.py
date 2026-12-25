import sys


def fewest_nights(n, k, a):
    total, low, high = sum(a), min(a), max(a)
    if low == high:
        return 0
    if n == k:
        return -1
    need = total - k * low
    start = max(high, (need + n - k - 1) // (n - k))
    for target in range(start, start + k):
        rest = n * target - total  # viz: try
        if rest % k == 0:
            return rest // k
    return -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(fewest_nights(d[0], d[1], d[2:]))


main()
