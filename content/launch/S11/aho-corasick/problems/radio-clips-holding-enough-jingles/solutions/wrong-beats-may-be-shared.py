import sys


def count_clips(show, k, jingles):
    kids, short = [{}], [0]
    for word in jingles:
        u = 0
        for ch in word:
            v = kids[u].get(ch)
            if v is None:
                v = kids[u][ch] = len(kids)
                kids.append({})
                short.append(0)
            u = v
        short[u] = len(word)
    fail = [0] * len(kids)
    order = [0]
    for u in order:
        for ch, v in kids[u].items():
            f = fail[u]
            while f and ch not in kids[f]:
                f = fail[f]
            fail[v] = kids[f].get(ch, 0) if u else 0
            if short[fail[v]]:
                short[v] = short[fail[v]]
            order.append(v)
    n = len(show)
    first = [n] * (n + 1)  # first[s]: earliest end of a jingle that starts at s
    u = 0
    for end, ch in enumerate(show):
        while u and ch not in kids[u]:
            u = fail[u]
        u = kids[u].get(ch, 0)
        if short[u]:
            start = end - short[u] + 1  # viz: found
            first[start] = min(first[start], end)
    jump = [n + 1] * (n + 2)  # jump[l]: where to look for the next jingle
    best, where = n, n
    near = [n] * (n + 2)
    for l in range(n - 1, -1, -1):
        if first[l] < n and first[l] <= best:
            best, where = first[l], l
        near[l] = best
        if best < n:
            jump[l] = where + 1
    at = list(range(n))
    k -= 1
    while k:
        if k & 1:
            at = [jump[x] for x in at]
        k >>= 1
        if k:
            jump = [jump[x] for x in jump]
    return sum(n - near[x] for x in at)


def main():
    data = sys.stdin.read().split()
    print(count_clips(data[3], int(data[2]), data[4:]))


main()
