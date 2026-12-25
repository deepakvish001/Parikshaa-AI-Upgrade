import sys


def dry_poles(heights, levels):
    # Return a list of (first, last), one for each level; positions start from 1.
    low, high = 0, len(heights) - 1
    while low < high:
        mid = (low + high) // 2
        if heights[mid] < heights[mid + 1]:
            low = mid + 1
        else:
            high = mid
    peak = low
    result = []
    for w in levels:
        if heights[peak] <= w:
            result.append((0, 0))
            continue
        low, high = 0, peak
        while low < high:
            mid = (low + high) // 2
            if heights[mid] > w:
                high = mid  # viz: left1
            else:
                low = mid + 1  # viz: left2
        first = low
        low, high = peak, len(heights) - 1
        while low < high:
            mid = (low + high + 1) // 2
            if heights[mid] > w:
                low = mid  # viz: right1
            else:
                high = mid - 1  # viz: right2
        result.append((first + 1, max(first + 1, len(heights) - first)))
    return result


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    heights = [int(x) for x in data[2:2 + n]]
    levels = [int(x) for x in data[2 + n:2 + n + q]]
    for first, last in dry_poles(heights, levels):
        print(first, last)


main()
