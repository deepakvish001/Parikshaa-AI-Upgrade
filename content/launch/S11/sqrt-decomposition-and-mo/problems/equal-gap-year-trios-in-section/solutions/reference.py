import sys
from math import isqrt


def trio_counts(year, l, r, d):
    # Question j is trays l[j] .. r[j] (from 1) and the gap d[j]. Return one answer for each.
    n, q = len(year), len(l)
    width = n // (isqrt(q) + 1) + 1
    keys = []
    for i in range(q):
        block = (l[i] - 1) // width
        end = r[i] - 1
        if block % 2:
            end = n - 1 - end
        keys.append((block * n + end) * q + i)
    keys.sort()
    have = [0] * 100001
    bits = bytearray(12501)

    def add(part):
        for y in part:
            if not have[y]:
                bits[y >> 3] |= 1 << (y & 7)
            have[y] += 1

    def drop(part):
        for y in part:
            have[y] -= 1
            if not have[y]:
                bits[y >> 3] &= ~(1 << (y & 7))

    out = [0] * q
    left = right = 0
    for key in keys:
        i = key % q
        a, b = l[i] - 1, r[i]
        if a < left:
            add(year[a:left])
        if b > right:
            add(year[right:b])
        if a > left:
            drop(year[left:a])
        if b < right:
            drop(year[b:right])
        left, right = a, b
        seen = int.from_bytes(bits, "little")
        gap = d[i]
        both = seen & (seen >> gap)
        if both:
            both &= seen >> (2 * gap)
        out[i] = both.bit_count()  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    l, r, d = [], [], []
    for _ in range(q):
        l.append(next(data))
        r.append(next(data))
        d.append(next(data))
    print(*trio_counts(year, l, r, d), sep="\n")


main()
