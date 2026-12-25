import sys
from bisect import bisect_right


def clean_rises(sold):
    # Return the number of clean rises.
    high = []
    low = []
    total = 0
    for j, x in enumerate(sold):
        while high and sold[high[-1]] < x:
            high.pop()
        limit = high[-1] if high else -1
        high.append(j)
        while low and sold[low[-1]] >= x:
            low.pop()
        low.append(j)
        total += len(low) - 1 - bisect_right(low, limit, 0, len(low) - 1)  # viz: day
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(clean_rises(data[1:]))


main()
