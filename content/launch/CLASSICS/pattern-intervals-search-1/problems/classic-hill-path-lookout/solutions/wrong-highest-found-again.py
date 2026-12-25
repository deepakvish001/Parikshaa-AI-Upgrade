import sys


def peak_stone(n, height):
    # height[i] is the height of stone i + 1. Return the number (from 1) of any lookout stone.
    for i in range(n):
        if height[i] == max(height):
            return i + 1
    low, high = 0, n - 1
    while low < high:
        mid = (low + high) // 2  # viz: probe
        if height[mid] < height[mid + 1]:
            low = mid + 1
        else:
            high = mid
    return low + 1  # viz: done


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    height = [int(x) for x in data[1:n + 1]]
    print(peak_stone(n, height))


main()
