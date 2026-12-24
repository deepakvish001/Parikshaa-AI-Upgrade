import sys


def most_pots(n, s):
    # Return the largest number of pots with at most one cool-down.
    from bisect import bisect_left

    after = [0] * (n + 1)
    ends = []
    for i in range(n - 1, -1, -1):
        k = bisect_left(ends, -s[i])
        ends[k:k + 1] = [-s[i]]
        after[i] = len(ends)
    ends = []
    best = after[0]
    for i in range(n):
        k = bisect_left(ends, s[i])
        ends[k:k + 1] = [s[i]]
        best = max(best, len(ends) + after[i + 1])  # viz: cut
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_pots(data[0], data[1:]))


main()
