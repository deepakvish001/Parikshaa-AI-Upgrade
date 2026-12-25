import sys
from math import isqrt


def shine_scores(year, l, r):
    # Section k is trays l[k] .. r[k], counted from 1. Return one score for each section.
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
    have = [0] * (max(year) + 1)
    at_least = [0] * (n + 2)
    out = [0] * q
    left, right, h = 0, -1, 0

    def take_in(part):
        for y in part:
            c = have[y] + 1
            have[y] = c
            at_least[c] += 1

    def throw_out(part):
        for y in part:
            c = have[y]
            have[y] = c - 1
            at_least[c] -= 1

    for key in keys:
        i = key % q
        a, b = l[i] - 1, r[i] - 1
        if a < left:
            take_in(year[a:left])
            left = a
        if b > right:
            take_in(year[right + 1:b + 1])
            right = b
        if a > left:
            throw_out(year[left:a])
            left = a
        if b < right:
            throw_out(year[b + 1:right + 1])
            right = b
        while at_least[h + 1] >= h + 1:
            h += 1
        while h and at_least[h] < h:
            h -= 1
        out[i] = h  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    l, r = [], []
    for _ in range(q):
        l.append(next(data))
        r.append(next(data))
    print(*shine_scores(year, l, r), sep="\n")


main()
