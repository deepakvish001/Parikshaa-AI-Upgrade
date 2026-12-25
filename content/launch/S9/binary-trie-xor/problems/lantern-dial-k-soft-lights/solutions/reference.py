import sys


def soft_dial(n, k, a):
    a = sorted(a)

    def solve(l, r, b, k):
        # best (limit, x) on the low bits 0..b for the codes a[l..r-1]
        if b < 0:
            return 0, 0
        if k == 1:
            return 0, a[l] & ((2 << b) - 1)  # viz: one
        start = ((a[l] >> (b + 1)) << (b + 1)) | (1 << b)
        m = bisect.bisect_left(a, start, l, r)  # viz: split
        options = []
        if k <= m - l:
            options.append(solve(l, m, b - 1, k))
        if k <= r - m:
            limit, x = solve(m, r, b - 1, k)
            options.append((limit, x | (1 << b)))
        if not options:
            limit, x = solve(m, r, b - 1, k - (m - l))
            options.append((limit | (1 << b), x))
            limit, x = solve(l, m, b - 1, k - (r - m))
            options.append((limit | (1 << b), x | (1 << b)))
        return min(options)  # viz: pick

    return solve(0, n, a[-1].bit_length() - 1, k)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(*soft_dial(n, k, a))


import bisect

main()
