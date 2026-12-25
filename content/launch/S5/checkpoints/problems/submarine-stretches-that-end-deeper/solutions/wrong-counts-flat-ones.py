import sys


def sinking_stretches(change):
    # Return the number of stretches whose sum is below 0.
    heights = [0]
    for c in change:
        heights.append(heights[-1] + c)
    count = 0
    width = 1
    n = len(heights)
    while width < n:
        for low in range(0, n, 2 * width):
            left = heights[low:low + width]
            right = heights[low + width:low + 2 * width]
            merged = []
            i = j = 0
            while i < len(left) and j < len(right):
                if right[j] <= left[i]:
                    count += len(left) - i  # viz: take
                    merged.append(right[j])
                    j += 1
                else:
                    merged.append(left[i])
                    i += 1
            heights[low:low + 2 * width] = merged + left[i:] + right[j:]
        width *= 2
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(sinking_stretches(data[1:]))


main()
