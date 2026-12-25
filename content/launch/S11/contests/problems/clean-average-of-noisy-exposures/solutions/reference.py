import sys
from bisect import bisect_left, bisect_right
from itertools import accumulate


def clipped_totals(n, a, requests):
    # requests is a list of (l, r, k), 1-based. Return a list of (count, sum) pairs.
    vals = sorted(set(a))
    rank = {v: i for i, v in enumerate(vals)}
    cur = [rank[v] for v in a]
    real = list(a)
    levels = []
    for bit in range(len(vals).bit_length() - 1, -1, -1):
        ones = [(c >> bit) & 1 for c in cur]
        zeros = list(accumulate([1 - b for b in ones], initial=0))
        total = list(accumulate([v if not b else 0 for v, b in zip(real, ones)], initial=0))
        levels.append((bit, zeros, total, zeros[-1]))
        order = [i for i in range(n) if not ones[i]] + [i for i in range(n) if ones[i]]
        cur = [cur[i] for i in order]
        real = [real[i] for i in order]

    def kth(l, r, k):
        res = 0
        for bit, zeros, total, split in levels:
            zl, zr = zeros[l], zeros[r]
            if k < zr - zl:
                l, r = zl, zr
            else:
                k -= zr - zl
                l, r = split + l - zl, split + r - zr
                res |= 1 << bit
        return vals[res]

    def below(l, r, x):
        count = got = 0
        for bit, zeros, total, split in levels:
            zl, zr = zeros[l], zeros[r]
            if (x >> bit) & 1:
                count += zr - zl
                got += total[r] - total[l]
                l, r = split + l - zl, split + r - zr
            else:
                l, r = zl, zr
        return count, got

    answers = []
    for l, r, k in requests:
        l -= 1
        h = (r - l + 1) // 2
        m = kth(l, r, h - 1)
        low, high = 0, h - 1
        while low < high:
            mid = (low + high) // 2  # viz: find
            if m - kth(l, r, mid) <= kth(l, r, mid + h - 1) - m:
                high = mid
            else:
                low = mid + 1
        d = kth(l, r, low + h - 1) - m
        if low:
            d = min(d, m - kth(l, r, low - 1))
        first = below(l, r, bisect_left(vals, m - k * d))
        last = below(l, r, bisect_right(vals, m + k * d))
        answers.append((last[0] - first[0], last[1] - first[1]))  # viz: done
    return answers


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2:n + 2]]
    it = iter(map(int, data[n + 2:]))
    requests = list(zip(it, it, it))
    for count, total in clipped_totals(n, a, requests):
        print(count, total)


main()
