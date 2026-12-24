import sys


def end_members(n, k):
    # Count the members of the branch of k who teach nobody.
    first_end = max(1, n // 2)
    low, high = k, k
    total = 0
    while low <= n:
        top = min(high, n)
        if top >= first_end:
            total += top - max(low, first_end) + 1
        low, high = 2 * low, 2 * high + 1  # viz: row
    return total


def main():
    n, k = [int(x) for x in sys.stdin.read().split()]
    print(end_members(n, k))


main()
