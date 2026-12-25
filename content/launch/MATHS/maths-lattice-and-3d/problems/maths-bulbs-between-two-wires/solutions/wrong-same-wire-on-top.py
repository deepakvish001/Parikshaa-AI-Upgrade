import sys


def floor_sum(n, m, a, b):
    total = 0
    while n > 0:
        total += (a // m) * n * (n - 1) // 2 + (b // m) * n  # viz: reduce
        a %= m
        b %= m
        high = a * n + b
        if high < m:
            break
        n, b, m, a = high // m, high % m, a, m
    return total


def count_bulbs(n, a, b, c, d, e, f):
    # Return the number of lit bulbs in columns 0..n.
    p = a * f - d * c
    s = b * f - e * c
    one = (a, b, c)
    two = (d, e, f)
    if p != 0:
        p = 0
    if p > 0:
        cut = min(max(-(s // p), 0), n + 1)
        blocks = [(0, cut, two, one), (cut, n + 1, one, two)]
    elif p < 0:
        cut = min(max(s // -p + 1, 0), n + 1)
        blocks = [(0, cut, one, two), (cut, n + 1, two, one)]
    elif s >= 0:
        blocks = [(0, n + 1, one, two)]
    else:
        blocks = [(0, n + 1, two, one)]
    total = 0
    for start, end, upper, lower in blocks:
        size = end - start
        if size > 0:
            ua, ub, uc = upper
            la, lb, lc = lower
            total += floor_sum(size, uc, ua, ua * start + ub)
            total += floor_sum(size, lc, -la, -(la * start + lb))
            total += size
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for t in range(data[0]):
        print(count_bulbs(*data[1 + 7 * t:8 + 7 * t]))


main()
