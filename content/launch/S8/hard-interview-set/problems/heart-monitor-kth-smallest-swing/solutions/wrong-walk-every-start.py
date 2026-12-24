import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a = data[0], data[1], data[2:]
    lo, hi = 0, max(a) - min(a)
    while lo < hi:
        mid = (lo + hi) // 2  # viz: mid
        total = 0
        for i in range(n):
            small = big = a[i]
            for j in range(i, n):
                small = min(small, a[j])
                big = max(big, a[j])
                if big - small > mid:
                    break
                total += 1
        lo, hi = (lo, mid) if total >= k else (mid + 1, hi)
    print(lo)


main()
