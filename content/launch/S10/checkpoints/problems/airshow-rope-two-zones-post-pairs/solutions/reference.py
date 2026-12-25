import sys


def count_ropes(x, y, p, q):
    # x[i], y[i] are the posts, counter-clockwise. Return the number of good ordered pairs.
    n = len(x)
    rx = [v - x[0] for v in x] * 2
    ry = [v - y[0] for v in y] * 2
    pre = [0] * (2 * n)
    for t in range(1, 2 * n):
        pre[t] = pre[t - 1] + rx[t - 1] * ry[t] - ry[t - 1] * rx[t]
    total = pre[n]
    most = total - q
    good = 0
    lo = hi = 1
    for i in range(n):
        if lo <= i:
            lo = i + 1
        if hi <= i:
            hi = i + 1
        end = i + n
        base, ax, ay = pre[i], rx[i], ry[i]
        while lo < end and pre[lo] - base + rx[lo] * ay - ry[lo] * ax < p:
            lo += 1
        while hi < end and pre[hi] - base + rx[hi] * ay - ry[hi] * ax <= most:
            hi += 1
        good += max(0, hi - lo)  # viz: add
    return good


def main():
    data = sys.stdin.buffer.read().split()
    n, p, q = int(data[0]), int(data[1]), int(data[2])
    x = [int(v) for v in data[3:3 + 2 * n:2]]
    y = [int(v) for v in data[4:4 + 2 * n:2]]
    print(count_ropes(x, y, p, q))


main()
