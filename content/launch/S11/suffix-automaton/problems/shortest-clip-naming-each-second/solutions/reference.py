import sys


def build(s):
    nxt, link, length = [{}], [-1], [0]
    ends = []
    last = 0
    for ch in s:
        cur = len(length)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[p] + 1 == length[q]:
                link[cur] = q
            else:
                clone = len(length)
                nxt.append(dict(nxt[q]))
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = clone
                link[cur] = clone
        last = cur
        ends.append(cur)
    return link, length, ends


def shortest_clips(s):
    n = len(s)
    link, length, ends = build(s)
    child = [False] * len(length)
    for v in range(1, len(length)):
        child[link[v]] = True
    start = [0] * (n + 1)
    by_len = [[] for _ in range(n + 1)]
    for e in range(1, n + 1):
        v = ends[e - 1]
        if not child[v]:
            m = length[link[v]] + 1
            start[e] = e - m + 1  # viz: unique
            by_len[m].append(e)
    best = [n] * (n + 2)
    skip = list(range(n + 2))

    def find(x):
        while skip[x] != x:
            skip[x] = skip[skip[x]]
            x = skip[x]
        return x

    for m in range(1, n + 1):
        for e in by_len[m]:
            i = find(e - m + 1)
            while i <= e:
                best[i] = m
                skip[i] = i + 1
                i = find(i + 1)
    far = 10 ** 9
    first_end = [far] * (n + 2)
    for e in range(1, n + 1):
        if start[e]:
            first_end[start[e]] = min(first_end[start[e]], e)
    after = far
    for i in range(n, 0, -1):
        best[i] = min(best[i], after - i + 1)
        after = min(after, first_end[i])
    before = -far
    for i in range(1, n + 1):
        best[i] = min(best[i], i - before + 1)
        if start[i]:
            before = max(before, start[i])
    return best[1:n + 1]


def main():
    s = sys.stdin.readline().strip()
    print(*shortest_clips(s))


main()
