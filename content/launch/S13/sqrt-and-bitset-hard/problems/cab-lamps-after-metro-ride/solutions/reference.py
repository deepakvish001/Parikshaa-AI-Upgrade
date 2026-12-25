import sys
from bisect import bisect_left


def lamps_lit(n, types, parents, events):
    # types[i] and parents[i] belong to station i (index 0 is not used); an event is (1, x, t) or (2, u, v).
    gap = 250
    kind = types[:]
    kids = [[] for _ in range(n + 1)]
    for x in range(2, n + 1):
        kids[parents[x]].append(x)
    order, todo = [], [1]
    depth = [0] * (n + 1)
    while todo:
        x = todo.pop()
        order.append(x)
        for y in kids[x]:
            depth[y] = depth[x] + 1
            todo.append(y)
    into = [0] * (n + 1)
    for i, x in enumerate(order):
        into[x] = i
    size = [1] * (n + 1)
    tall = [0] * (n + 1)
    mark = [0] * (n + 1)
    for x in reversed(order):
        if x == 1 or tall[x] == gap:
            mark[x] = x
            tall[x] = -1
        size[parents[x]] += size[x]
        tall[parents[x]] = max(tall[parents[x]], tall[x] + 1)
    row = {}
    marked = []
    for x in order:
        if mark[x]:
            lamps = set()
            y = x
            while y and (y == x or not row.get(y)):
                lamps ^= {kind[y]}
                y = parents[y]
            bits = bytearray((n >> 3) + 1)
            for t in lamps:
                bits[t >> 3] |= 1 << (t & 7)
            row[x] = int.from_bytes(bits, "little") ^ row.get(y, 0)
            marked.append(x)
        else:
            mark[x] = mark[parents[x]]
    enter = [into[x] for x in marked]
    answers = []
    for what, x, y in events:
        if what == 1:
            change = 1 << kind[x] ^ 1 << y
            kind[x] = y
            for i in range(bisect_left(enter, into[x]), bisect_left(enter, into[x] + size[x])):
                row[marked[i]] ^= change
            continue
        lamps = set()
        for s in (x, y):
            end = mark[s]
            while s != end:
                t = kind[s]
                if t in lamps:
                    lamps.remove(t)
                else:
                    lamps.add(t)
                s = parents[s]  # viz: climb
        u, v = (x, y) if depth[x] <= depth[y] else (y, x)
        goal = into[v]
        while not into[mark[u]] <= goal < into[mark[u]] + size[mark[u]]:
            u = parents[mark[u]]
        while not into[u] <= goal < into[u] + size[u]:
            u = parents[u]
        lamps ^= {kind[u]}
        far = row[mark[x]] ^ row[mark[y]]
        lit = far.bit_count() + len(lamps)
        if far:
            bits = far.to_bytes((n >> 3) + 1, "little")
            for t in lamps:
                if bits[t >> 3] >> (t & 7) & 1:
                    lit -= 2
        answers.append(lit)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    types = [0] + data[2:n + 2]
    parents = [0, 0] + data[n + 2:2 * n + 1]
    rest = data[2 * n + 1:]
    events = list(zip(rest[::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, lamps_lit(n, types, parents, events))))


main()
