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


def count_phrases(logs):
    text = "{".join(logs) + "{"
    owner = []
    left = []
    for station, log in enumerate(logs):
        owner += [station] * (len(log) + 1)
        left += range(len(log), -1, -1)
    sa, rank, lcp = build([ord(c) for c in text])
    letters = len(text) - len(logs)
    size = 1
    while size < len(logs):
        size *= 2
    seen = [-1] * (2 * size)

    def stretch_min(lo, hi):
        best = letters
        lo += size
        hi += size + 1
        while lo < hi:
            if lo & 1:
                best = min(best, seen[lo])
                lo += 1
            if hi & 1:
                hi -= 1
                best = min(best, seen[hi])
            lo //= 2
            hi //= 2
        return best

    total = 0
    stack = [[0, 0, len(logs), -1]]
    for p in range(1, letters + 1):
        last = owner[sa[p - 1]]
        node = last + size
        seen[node] = p - 1
        node //= 2
        while node:
            seen[node] = min(seen[2 * node], seen[2 * node + 1])
            node //= 2
        common = 0
        if p < letters:
            common = min(lcp[p], left[sa[p - 1]], left[sa[p]])  # viz: next
        start, lo, hi = p - 1, last, last
        while stack[-1][0] > common:
            depth, start, other_lo, other_hi = stack.pop()
            lo, hi = min(lo, other_lo), max(hi, other_hi)
            if hi > lo and min(seen[size + lo + 1], seen[size + hi - 1]) >= start:
                total += depth - max(common, stack[-1][0])
        top = stack[-1]
        if top[0] < common:
            stack.append([common, start, lo, hi])
        else:
            top[2], top[3] = min(top[2], lo), max(top[3], hi)
    return total


def main():
    data = sys.stdin.read().split()
    print(count_phrases(data[1:]))


main()
