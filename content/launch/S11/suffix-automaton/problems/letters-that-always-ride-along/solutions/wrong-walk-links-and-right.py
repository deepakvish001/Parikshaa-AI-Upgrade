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
    return nxt, link, length, ends


def forced_around(s, queries):
    nxt, link, length, ends = build(s)
    total = len(length)
    order = sorted(range(total), key=length.__getitem__)
    at_end = [False] * total
    v = ends[-1]
    while v > 0:
        at_end[v] = True
        v = link[v]
    right = [0] * total
    for v in reversed(order):
        if not at_end[v] and len(nxt[v]) == 1:
            w = next(iter(nxt[v].values()))
            right[v] = right[w] + 1
    up = [[max(x, 0) for x in link]]
    while (1 << len(up)) <= len(s):
        prev = up[-1]
        up.append([prev[x] for x in prev])
    up.reverse()
    out = []
    for l, r in queries:
        size = r - l + 1
        v = ends[r - 1]
        while length[link[v]] >= size:
            v = link[v]
        w, steps = v, 0
        while not at_end[w] and len(nxt[w]) == 1:
            w = next(iter(nxt[w].values()))
            steps += 1
        out.append((length[v] - size, steps))
    return out


def main():
    data = sys.stdin.read().split()
    s = data[0]
    q = int(data[1])
    queries = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(q)]
    for a, b in forced_around(s, queries):
        print(a, b)


main()
