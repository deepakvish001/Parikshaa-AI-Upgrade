import sys


def most_laddoos(n, k, s):
    # Return the largest number of laddoos plate k can have.
    def side(v, length):
        return length * (2 * v - 1 - length) // 2

    lo, hi = 1, s
    while lo < hi:
        mid = (lo + hi + 1) // 2
        total = mid + side(mid, k - 1) + side(mid, n - k)
        if total <= s:  # viz: try
            lo = mid
        else:
            hi = mid - 1
    return lo


def main():
    n, k, s = map(int, sys.stdin.read().split())
    print(most_laddoos(n, k, s))


main()
