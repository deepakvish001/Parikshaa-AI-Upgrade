import sys


def most_laddoos(n, k, s):
    # Return the largest number of laddoos plate k can have.
    def side(v, length):
        if v > length:
            return length * (2 * v - 1 - length) // 2
        return v * (v - 1) // 2 + length - (v - 1)

    lo = 1
    while lo < s and lo + 1 + side(lo + 1, k - 1) + side(lo + 1, n - k) <= s:
        lo += 1
    return lo


def main():
    n, k, s = map(int, sys.stdin.read().split())
    print(most_laddoos(n, k, s))


main()
