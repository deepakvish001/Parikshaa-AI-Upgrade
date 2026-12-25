import sys
from bisect import bisect_left, bisect_right


def count_strips(n, D, a):
    mod = 1000000007
    values = sorted(set(a))
    m = len(values)
    tree = [0] * (m + 1)
    current = [0] * m

    def prefix(i):
        s = 0
        while i:
            s += tree[i]
            i -= i & -i
        return s

    total = 0
    for x in a:
        p = bisect_left(values, x)
        lo = bisect_right(values, x - D)
        hi = bisect_left(values, x + D)
        near = 0
        for k in range(m):
            if abs(values[k] - x) < D:
                near += current[k]
        fresh = (1 + total - near) % mod  # viz: fresh
        change = (fresh - current[p]) % mod
        current[p] = fresh
        total = (total + change) % mod
        i = p + 1
        while i <= m:
            tree[i] += change
            i += i & -i
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(count_strips(data[0], data[1], data[2:]))


main()
