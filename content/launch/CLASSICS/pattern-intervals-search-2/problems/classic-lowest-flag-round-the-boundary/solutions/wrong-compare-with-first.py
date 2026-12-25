import sys


def lowest_flag(height):
    # Return the smallest height of the rotated sorted list.
    lo, hi = 0, len(height) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if height[mid] >= height[lo]:
            lo = mid + 1
        else:
            hi = mid
    return height[lo]


def main():
    data = sys.stdin.read().split()
    print(lowest_flag([int(x) for x in data[1:]]))


main()
