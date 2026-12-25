import sys


def build(s):
    n = len(s)
    rank = [ord(c) for c in s]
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


def count_pieces(s, lo, hi):
    n = len(s)
    air = [0] * (n + 1)
    for i, c in enumerate(s):
        air[i + 1] = air[i] + (3 if c == "-" else 1)
    first = [0] * n
    last = [0] * n
    a = b = 0
    for i in range(n):
        a = max(a, i)
        while a < n and air[a] - air[i] < lo:
            a += 1
        if air[a] - air[i] < lo:
            a = n + 1
        first[i] = a - i
        b = max(b, i)
        while b < n and air[b + 1] - air[i] <= hi:
            b += 1
        last[i] = b - i
        a = min(a, n)
    sa, rank, lcp = build(s)
    total = 0
    for p in range(n):
        start = sa[p]
        low = max(first[start] - 1, lcp[p])
        total += max(0, last[start] - low)  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    print(count_pieces(data[0], int(data[1]), int(data[2])))


main()
