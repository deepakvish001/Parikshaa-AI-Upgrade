import sys
from functools import cmp_to_key


def build(s):
    # suffix order, ranks, and lcp[p] = common start of the suffixes at sorted places p - 1 and p
    n = len(s)
    rank = list(s)
    sa = list(range(n))
    k = 1
    while True:
        base = max(rank) + 2
        key = [r * base for r in rank]
        for i in range(n - k):
            key[i] += rank[i + k] + 1
        sa.sort(key=key.__getitem__)
        rank = [0] * n
        r = 0
        last = key[sa[0]]
        for i in sa:
            if key[i] != last:
                r += 1
                last = key[i]
            rank[i] = r
        if r == n - 1:
            break
        k *= 2
    lcp = [0] * n
    h = 0
    for i in range(n):
        p = rank[i]
        if p == 0:
            h = 0
            continue
        j = sa[p - 1]
        while i + h < n and j + h < n and s[i + h] == s[j + h]:
            h += 1
        lcp[p] = h
        if h:
            h -= 1
    return sa, rank, lcp


def count_shapes(s):
    n = len(s)
    back = [0] * n
    last = {}
    for i, c in enumerate(s):
        if c in last:
            back[i] = i - last[c]
        last[c] = i
    sa, rank, lcp = build(back)
    table = [lcp]
    half = 1
    while 2 * half <= n:
        row = table[-1]
        table.append([x if x < y else y for x, y in zip(row, row[half:])])
        half *= 2
    first = [None] * n
    seen = {}
    for i in range(n - 1, -1, -1):
        seen[s[i]] = i
        first[i] = {p - i for p in seen.values()}

    def same(i, j):
        size = n - max(i, j)
        zi, zj = first[i], first[j]
        k = 0
        for t in sorted(zi | zj):
            if t >= size:
                break
            if k < t:
                a, b = rank[i + k], rank[j + k]
                if a > b:
                    a, b = b, a
                level = (b - a).bit_length() - 1
                x, y = table[level][a + 1], table[level][b - (1 << level) + 1]
                if y < x:
                    x = y
                if x < t - k:
                    return min(k + x, size)
            if (0 if t in zi else back[i + t]) != (0 if t in zj else back[j + t]):
                return t
            k = t + 1
        if k < size:
            a, b = rank[i + k], rank[j + k]
            if a > b:
                a, b = b, a
            level = (b - a).bit_length() - 1
            k += min(table[level][a + 1], table[level][b - (1 << level) + 1])
        return min(k, size)

    def order(i, j):
        k = same(i, j)
        if k == n - max(i, j):
            return j - i
        a = 0 if k in first[i] else back[i + k]
        b = 0 if k in first[j] else back[j + k]
        return a - b

    starts = sorted(range(n), key=cmp_to_key(order))
    total = 0
    for p in range(n):
        shared = same(starts[p - 1], starts[p]) if p else 0
        total += n - starts[p] - shared  # viz: add
    return total


def main():
    print(count_shapes(sys.stdin.read().split()[0]))


main()
