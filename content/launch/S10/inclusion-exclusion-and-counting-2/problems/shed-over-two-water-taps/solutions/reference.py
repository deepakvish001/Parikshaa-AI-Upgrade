import sys


def count_spots(W, H, a, b, taps):
    k = len(taps)
    boxes = [None] * (1 << k)
    size = [0] * (1 << k)
    boxes[0] = (1, W - a + 1, 1, H - b + 1)
    total = 0
    for mask in range(1, 1 << k):
        x, y = taps[(mask & -mask).bit_length() - 1]
        rest = mask & (mask - 1)
        left, right, low, high = boxes[rest]
        left, right = max(left, x - a + 1), min(right, x)
        low, high = max(low, y - b + 1), min(high, y)
        boxes[mask] = (left, right, low, high)
        size[mask] = size[rest] + 1
        area = max(0, right - left + 1) * max(0, high - low + 1)
        weight = size[mask] - 1 if size[mask] % 2 == 0 else 1 - size[mask]
        total += weight * area  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    W, H, a, b, k = data[:5]
    taps = [(data[5 + 2 * i], data[6 + 2 * i]) for i in range(k)]
    print(count_spots(W, H, a, b, taps))


main()
