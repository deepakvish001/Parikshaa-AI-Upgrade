import sys


def peak_stone(n, height):
    # height[i] is the height of stone i + 1. Return the number (from 1) of any lookout stone.
    low, high = 0, n - 1
    while low < high:
        mid = (low + high) // 2  # viz: probe
        if height[mid] < height[mid + 1]:
            low = mid + 1
        else:
            high = mid
    for i in range(1, n - 1):
        if height[i - 1] < height[i] > height[i + 1]:
            return i + 1
    return 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    height = [int(x) for x in data[1:n + 1]]
    print(peak_stone(n, height))


main()
