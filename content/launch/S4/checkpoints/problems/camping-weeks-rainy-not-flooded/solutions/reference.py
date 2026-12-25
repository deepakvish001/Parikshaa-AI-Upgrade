import sys


def good_stretches(n, k, w, s, a):
    total = wet = good = 0
    for i in range(n):
        total += a[i]  # viz: day
        wet += a[i] > 0
        if i >= k:
            total -= a[i - k]
            wet -= a[i - k] > 0
        if i >= k - 1 and wet >= w and total <= s:
            good += 1
    return good


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, w, s = data[:4]
    print(good_stretches(n, k, w, s, data[4:]))


main()
