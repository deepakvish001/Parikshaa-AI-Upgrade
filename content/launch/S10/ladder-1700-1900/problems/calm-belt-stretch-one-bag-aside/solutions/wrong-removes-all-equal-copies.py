import sys
from bisect import bisect_left, insort


def count_calm(n, d, w):
    window = []
    total, left = 0, 0
    for right in range(n):
        insort(window, w[right])
        while len(set(window)) > 2 and sorted(set(window))[-2] - window[0] > d and window[-1] - sorted(set(window))[1] > d:
            del window[bisect_left(window, w[left])]  # viz: drop
            left += 1
        total += right - left + 1  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    print(count_calm(n, d, [int(x) for x in data[2:]]))


main()
