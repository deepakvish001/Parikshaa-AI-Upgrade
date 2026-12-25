import sys


def count_trips(lamps, queries):
    # queries is a list of [1, i] or [2, l, r] (towers from 1). Return the answers of type 2.
    n = len(lamps)
    dark = [0] * (n + 2)
    for i, ch in enumerate(lamps, 1):
        dark[i] = int(ch)
    tree = [0] * (n + 1)
    mark = [0] * (n + 1)

    def add(i, v):
        while i <= n:
            tree[i] += v
            i += i & -i

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i &= i - 1
        return s

    def refresh(i):
        if i <= n:
            now = 1 if dark[i] and not dark[i - 1] else 0
            if now != mark[i]:
                add(i, now - mark[i])
                mark[i] = now

    for i in range(1, n + 1):
        refresh(i)
    out = []
    for query in queries:
        if query[0] == 1:
            i = query[1]
            dark[i] ^= 1
            refresh(i)  # viz: flip
            refresh(i + 1)
        else:
            l, r = query[1], query[2]
            out.append(dark[l] + total(r) - total(l))  # viz: ask
    return out


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    lamps = data[2]
    queries, at = [], 3
    for _ in range(q):
        size = 2 if data[at] == "1" else 3
        queries.append([int(x) for x in data[at:at + size]])
        at += size
    print(*count_trips(lamps, queries), sep="\n")


main()
