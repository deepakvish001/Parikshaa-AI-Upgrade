import sys


def build_sam(s):
    # State 0 is the empty pattern. ends[i] is the state of the prefix ending at i; order lists states by length.
    nxt, link, length, ends = [{}], [-1], [0], []
    last = 0
    for ch in s:
        cur = len(nxt)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = cur + 1
                nxt.append(nxt[q].copy())
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        ends.append(cur)
        last = cur
    order = sorted(range(len(nxt)), key=length.__getitem__)
    return nxt, link, length, ends, order


def find_cards(s, lengths, ks):
    # Return a list: the first place of each requested card, or -1.
    n = len(s)
    _, link, length, ends, order = build_sam(s[::-1])
    m = len(link)
    first = [n] * m
    for j in range(n):
        first[ends[j]] = n - 1 - j
    for v in order[:0:-1]:
        if first[v] < first[link[v]]:
            first[link[v]] = first[v]
    letter = [""] + [s[first[v] + length[link[v]]] for v in range(1, m)]
    kids = [[] for _ in range(m)]
    for v in sorted(range(1, m), key=letter.__getitem__, reverse=True):
        kids[link[v]].append(v)
    rank, pre, stack = [0] * m, [], [0]
    while stack:
        v = stack.pop()
        rank[v] = len(pre)
        pre.append(v)
        stack.extend(kids[v])
    asked = [[] for _ in range(n + 1)]
    for i, size in enumerate(lengths):
        asked[size].append(i)
    tree = [0] * (m + 1)
    top = 1 << (m.bit_length() - 1)

    def add(at, delta):
        while at <= m:
            tree[at] += delta
            at += at & -at

    answer = [-1] * len(ks)
    cards = done = 0
    for size in range(1, n + 1):
        while done < m and length[order[done]] == size - 1:
            v = order[done]
            done += 1
            if v:
                add(rank[v] + 1, -1)
                cards -= 1
            for c in kids[v]:
                add(rank[c] + 1, 1)
                cards += 1
        for i in asked[size]:
            k = ks[i]
            if k > cards:
                continue
            at, step = 0, top
            while step:
                if at + step <= m and tree[at + step] < k:
                    at += step
                    k -= tree[at]
                step >>= 1
            answer[i] = first[pre[at]] + 1  # viz: card
    return answer


def main():
    data = sys.stdin.read().split()
    numbers = [int(x) for x in data[3:]]
    print(*find_cards(data[2], numbers[::2], numbers[1::2]), sep="\n")


main()
