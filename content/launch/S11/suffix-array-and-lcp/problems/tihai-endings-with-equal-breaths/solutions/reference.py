import sys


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


def matcher(s):
    # returns ask(i, j), the number of equal letters from places i and j (i != j)
    sa, rank, lcp = build([ord(c) for c in s])
    table = [lcp]
    half = 1
    while 2 * half <= len(s):
        row = table[-1]
        table.append([x if x < y else y for x, y in zip(row, row[half:])])
        half *= 2

    def ask(i, j):
        a, b = rank[i], rank[j]
        if a > b:
            a, b = b, a
        k = (b - a).bit_length() - 1
        x, y = table[k][a + 1], table[k][b - (1 << k) + 1]
        return x if x < y else y

    return ask


def count_thrice(g, s):
    n = len(s)
    ahead = matcher(s)
    behind = matcher(s[::-1])
    total = 0
    size = 1
    while 3 * size + 2 * g <= n:
        d = size + g
        for c in range(0, n - 2 * d, size):
            a, b = c + d, c + 2 * d  # viz: check
            if s[c] != s[a] or s[c] != s[b]:
                continue
            forward = min(ahead(c, a), ahead(a, b))
            back = min(behind(n - 1 - c, n - 1 - a), behind(n - 1 - a, n - 1 - b))
            low = max(c - size + 1, c - back + 1)
            high = min(c, c + forward - size)
            if high >= low:
                total += high - low + 1
        size += 1
    return total


def main():
    data = sys.stdin.read().split()
    print(count_thrice(int(data[0]), data[1]))


main()
