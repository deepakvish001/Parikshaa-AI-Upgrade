import sys


def critical_corners(xs, ys, wx, wy):
    # Return a list with the answer for each well.
    n = len(xs)

    def turn(i, j, px, py):
        return (xs[j] - xs[i]) * (py - ys[i]) - (ys[j] - ys[i]) * (px - xs[i])

    result = []
    for px, py in zip(wx, wy):
        if turn(0, 1, px, py) < 0 or turn(0, n - 1, px, py) > 0:
            result.append(-1)
            continue
        lo, hi = 1, n - 1
        while hi - lo > 1:
            mid = (lo + hi) // 2
            if turn(0, mid, px, py) >= 0:
                lo = mid
            else:
                hi = mid
        if turn(lo, lo + 1, px, py) < 0:
            result.append(-1)
            continue
        needed = 0
        for i in {lo, (lo + 1) % n, n - 1, 0, 1}:
            if turn((i - 1) % n, (i + 1) % n, px, py) <= 0:
                needed += 1
        result.append(needed)  # viz: well
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(v) for v in data[2:]]
    xs, ys = nums[0:2 * n:2], nums[1:2 * n:2]
    wx, wy = nums[2 * n::2], nums[2 * n + 1::2]
    for value in critical_corners(xs, ys, wx, wy):
        print(value)


main()
