import sys
from bisect import bisect_left, bisect_right
from math import gcd


def narrowest_strip(n, W, x, y, g):
    # Return (p, q): the square of the smallest width is p / q in lowest terms.
    if n == 1:
        return 0, 1
    chests = sorted(zip(x, y, g))
    pairs = []
    keys = []
    for i in range(n):
        xi, yi, _ = chests[i]
        for j in range(i + 1, n):
            dx, dy = chests[j][0] - xi, chests[j][1] - yi
            # two different slopes differ by more than 1/2^22, so this whole number sorts them exactly
            slope = ((dy + 1001 * dx) << 22) // dx if dx else 2002 << 22
            keys.append(slope << 19 | len(pairs))
            pairs.append((i, j))
    keys.sort()
    order = list(range(n))
    place = list(range(n))
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + chests[i][2]
    p, q = 1, 0
    for key in keys:
        i, j = pairs[key & 524287]
        a, b = place[i], place[j]  # b == a + 1
        xi, yi, _ = chests[i]
        dx, dy = chests[j][0] - xi, chests[j][1] - yi
        length = dx * dx + dy * dy
        up = bisect_left(pre, pre[a] + W)
        if up <= n and a == 0:
            other = chests[order[up - 1]]
            area = dx * (other[1] - yi) - dy * (other[0] - xi)
            if area * area * q < p * length:
                p, q = area * area, length
        down = bisect_right(pre, pre[b + 1] - W) - 1
        if down >= 0 and b == n - 1:
            other = chests[order[down]]
            area = dx * (other[1] - yi) - dy * (other[0] - xi)
            if area * area * q < p * length:
                p, q = area * area, length
        order[a], order[b] = j, i  # viz: turn
        place[i], place[j] = b, a
        pre[b] = pre[a] + chests[j][2]
    d = gcd(p, q)
    return p // d, q // d


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, W = data[0], data[1]
    print(*narrowest_strip(n, W, data[2::3], data[3::3], data[4::3]))


main()
