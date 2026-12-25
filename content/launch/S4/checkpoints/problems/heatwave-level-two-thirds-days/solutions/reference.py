import sys


def heat_level(n, k, t):
    def possible(v):
        now = old = low = 0
        for j in range(n):
            now += 1 if t[j] >= v else -2
            if j >= k:
                old += 1 if t[j - k] >= v else -2
                low = min(low, old)
            if j >= k - 1:
                if now >= low:  # viz: test
                    return True
        return False

    levels = sorted(set(t))
    lo, hi = 0, len(levels) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if possible(levels[mid]):
            lo = mid
        else:
            hi = mid - 1
    return levels[lo]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(heat_level(data[0], data[1], data[2:]))


main()
