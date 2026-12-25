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


def tables(values):
    rows = [values]
    half = 1
    while 2 * half <= len(values):
        last = rows[-1]
        rows.append(list(map(min, last[:-half], last[half:])))
        half *= 2
    return rows


def look_up(s, ks):
    n = len(s)
    sa, rank, lcp = build(s)
    low = tables(lcp)
    start = tables(sa)
    on = [[] for _ in range(n + 2)]
    off = [[] for _ in range(n + 2)]
    for p in range(n):
        on[lcp[p] + 1].append(p)
        off[n - sa[p] + 1].append(p)
    order = sorted(range(len(ks)), key=ks.__getitem__)
    answers = [None] * len(ks)
    tree = [0] * (n + 1)
    top = n.bit_length()
    alive = before = at = 0
    for length in range(1, n + 1):
        for change, places in ((1, on[length]), (-1, off[length])):
            for p in places:
                alive += change
                p += 1
                while p <= n:
                    tree[p] += change
                    p += p & -p
        while at < len(order) and ks[order[at]] <= before + alive:
            need = ks[order[at]] - before
            p = 0
            for b in range(top - 1, -1, -1):
                step = p + (1 << b)
                if step <= n and tree[step] < need:
                    p = step
                    need -= tree[step]
            end = p + 1
            for b in range(len(low) - 1, -1, -1):
                if end < len(low[b]) and low[b][end] >= length:
                    end += 1 << b
            level = (end - p).bit_length() - 1
            first = min(start[level][p], start[level][end - (1 << level)])
            answers[order[at]] = (first + 1, length)  # viz: answer
            at += 1
        before += alive  # viz: length
    return answers


def main():
    data = sys.stdin.read().split()
    ks = [int(x) for x in data[2:]]
    print("\n".join("-1" if a is None else f"{a[0]} {a[1]}" for a in look_up(data[0], ks)))


main()
