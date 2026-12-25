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


def by_first_letter(s):
    # how many different blocks of s start with each of the 26 letters
    n = len(s)
    found = [0] * 26
    for i in range(n):
        best = 0
        for j in range(i):
            h = 0
            while i + h < n and s[i + h] == s[j + h]:
                h += 1
            best = max(best, h)
        found[ord(s[i]) - 97] += n - i - best
    return found


def count_telegrams(a, b):
    start = by_first_letter(a)
    end = by_first_letter(a[::-1])
    other = by_first_letter(b)
    blocks = sum(start)
    total = 0
    for c in range(26):
        if other[c]:
            extends = end[c] - 1 if end[c] else 0
            total += (blocks - extends) * other[c] + extends
    return total


def main():
    a, b = sys.stdin.read().split()
    print(count_telegrams(a, b))


main()
