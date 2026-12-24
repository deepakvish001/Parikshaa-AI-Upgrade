import sys


def most_halts(n, lo, hi, h):
    # Return the largest number of halts.
    from bisect import bisect_left, bisect_right

    heights = sorted(set(h))
    size = len(heights)
    tree = [0] * (2 * size)
    for i, x in enumerate(h):
        left = bisect_left(heights, x - hi) + size
        right = bisect_right(heights, x - lo) + size
        before = 0
        while left < right:
            if left & 1:
                if tree[left] > before:
                    before = tree[left]
                left += 1
            if right & 1:
                right -= 1
                if tree[right] > before:
                    before = tree[right]
            left >>= 1
            right >>= 1
        length = before + 1  # viz: ask
        at = bisect_left(heights, x) + size
        while at:
            if tree[at] < length:
                tree[at] = length
            at >>= 1
    return tree[1] if size > 1 else 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_halts(data[0], data[1], data[2], data[3:]))


main()
