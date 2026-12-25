import sys


def lowest_flag(height):
    # Return the smallest height of the rotated sorted list.
    lo, hi = 0, len(height) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if height[mid] > height[hi]:
            lo = mid + 1  # viz: right
        elif height[mid] <= height[hi]:
            hi = mid  # viz: left
        else:
            hi -= 1  # viz: twin
    return height[lo]


def main():
    data = sys.stdin.read().split()
    print(lowest_flag([int(x) for x in data[1:]]))


main()
