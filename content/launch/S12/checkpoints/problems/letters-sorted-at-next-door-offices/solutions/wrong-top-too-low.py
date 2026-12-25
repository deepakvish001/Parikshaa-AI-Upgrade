import sys


def least_minutes(n, x, w):
    def enough(t):
        left, here = 0, x[0]
        for j in range(n):
            room = w[j] * t - left
            if room < 0:
                return False
            used = min(room, here)
            left = here - used
            here = x[j + 1] - min(room - used, x[j + 1]) if j + 1 < n else 0
        return left == 0

    lo, hi = 0, max(x)
    if not enough(hi):
        return -1
    while lo < hi:
        mid = (lo + hi) // 2
        if enough(mid):
            hi = mid  # viz: try
        else:
            lo = mid + 1  # viz: more
    return lo


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    print(least_minutes(n, data[1:1 + n], data[1 + n:]))


main()
