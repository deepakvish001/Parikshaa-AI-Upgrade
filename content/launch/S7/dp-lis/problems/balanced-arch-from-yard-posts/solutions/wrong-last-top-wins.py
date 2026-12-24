import sys


def best_arch(n, h):
    # Return (number of posts, position of the top post).
    from bisect import bisect_left

    right = [0] * n
    ends = []
    for i in range(n - 1, -1, -1):
        k = bisect_left(ends, h[i])
        ends[k:k + 1] = [h[i]]
        right[i] = k + 1
    ends = []
    best, where = 0, 0
    for i in range(n):
        k = bisect_left(ends, h[i])
        ends[k:k + 1] = [h[i]]
        size = 2 * min(k + 1, right[i]) - 1  # viz: top
        if size >= best:
            best, where = size, i + 1
    return best, where


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*best_arch(data[0], data[1:]))


main()
