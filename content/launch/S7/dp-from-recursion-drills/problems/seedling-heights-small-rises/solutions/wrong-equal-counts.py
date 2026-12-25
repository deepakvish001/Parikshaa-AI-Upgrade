import sys


def longest_growth(n, d, h):
    size = [1] * n
    for i in range(n):
        for j in range(i):
            if 0 <= h[i] - h[j] <= d and size[j] + 1 > size[i]:
                size[i] = size[j] + 1
        top = size[i]  # viz: day
    return max(size)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_growth(data[0], data[1], data[2:]))


main()
