import sys
from math import gcd


def fair_ropes(n, x, y, d):
    # Posts (x[k], y[k]) counter-clockwise. Return the number of fair ropes.
    xs = [x[k % n] - x[0] for k in range(2 * n)]
    ys = [y[k % n] - y[0] for k in range(2 * n)]
    area = [0] * (2 * n)
    edge = [0] * (2 * n)
    for k in range(2 * n - 1):
        area[k + 1] = area[k] + xs[k] * ys[k + 1] - ys[k] * xs[k + 1]
        edge[k + 1] = edge[k] + gcd(xs[k + 1] - xs[k], ys[k + 1] - ys[k])
    inside = (area[n] - edge[n] + 2) // 2

    def diff(i, j):
        rope = gcd(xs[j] - xs[i], ys[j] - ys[i])
        twice = area[j] - area[i] + xs[j] * ys[i] - ys[j] * xs[i]
        one = (twice - (edge[j] - edge[i] + rope) + 2) // 2
        return 2 * one - inside + rope - 1

    total = 0
    lo = hi = 0
    for i in range(n):
        last = i + n - 2
        lo = max(lo, i + 2)
        while lo <= last and diff(i, lo) < -d:
            lo += 1
        hi = max(hi, lo)
        while hi <= last and diff(i, hi) <= d:
            hi += 1
        total += hi - lo  # viz: count
    return total // 2


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    x = [int(v) for v in data[2::2]]
    y = [int(v) for v in data[3::2]]
    print(fair_ropes(n, x, y, d))


main()
