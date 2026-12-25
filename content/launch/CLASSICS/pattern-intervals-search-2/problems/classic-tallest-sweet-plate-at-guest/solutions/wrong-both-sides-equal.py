import sys


def most_laddoos(n, k, s):
    # Return the largest number of laddoos plate k can have.
    def side(v, length):
        if v > length:
            return length * (2 * v - 1 - length) // 2
        return v * (v - 1) // 2 + length - (v - 1)

    lo, hi = 1, s
    while lo < hi:
        mid = (lo + hi + 1) // 2
        total = mid + side(mid, (n - 1) // 2) + side(mid, n // 2)
        if total <= s:  # viz: try
            lo = mid
        else:
            hi = mid - 1
    return lo


def main():
    n, k, s = map(int, sys.stdin.read().split())
    print(most_laddoos(n, k, s))


main()
