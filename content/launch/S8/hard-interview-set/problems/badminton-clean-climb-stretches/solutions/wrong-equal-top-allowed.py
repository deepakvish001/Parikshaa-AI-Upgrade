import sys
from bisect import bisect_right


def count_climbs(r, L):
    low, high = [], []
    total = 0
    for j, x in enumerate(r):
        while high and r[high[-1]] <= x:
            high.pop()
        wall = high[-1] if high else -1
        while low and r[low[-1]] >= x:
            low.pop()
        found = max(0, bisect_right(low, j - L + 1) - bisect_right(low, wall))
        total += found  # viz: end
        low.append(j)
        high.append(j)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_climbs(data[2:], data[1]))


main()
