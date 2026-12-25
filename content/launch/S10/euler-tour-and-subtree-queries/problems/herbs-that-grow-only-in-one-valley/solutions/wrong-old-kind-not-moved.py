import sys


def local_herbs(n, parent, herb, events):
    # events are (1, v, c) or (2, v, 0). Return the counts of the type 2 events.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    order, stack = [], [1]
    while stack:
        v = stack.pop()
        order.append(v)
        stack.extend(kids[v])
    up = [0] * (n + 1)
    for v in range(2, n + 1):
        up[v] = parent[v]
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in reversed(order[1:]):
        p = up[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    tin = [0] * (n + 1)
    depth = [0] * (n + 1)
    head = [1] * (n + 1)
    for i, v in enumerate(order, 1):
        tin[v] = i
        if v > 1:
            p = up[v]
            depth[v] = depth[p] + 1
            head[v] = head[p] if heavy[p] == v else v

    def lca(a, b):
        while head[a] != head[b]:
            if depth[head[a]] < depth[head[b]]:
                a, b = b, a
            a = up[head[a]]
        return a if depth[a] < depth[b] else b

    herb = list(herb)
    places = [[] for _ in range(n + 1)]
    for i, v in enumerate(order, 1):
        places[herb[v]].append(i)
    tree = [0] * (n + 1)
    mark = [0] * (n + 1)

    def add(i, value):
        while i <= n:
            tree[i] += value
            i += i & -i

    def total(i):
        result = 0
        while i:
            result += tree[i]
            i &= i - 1
        return result

    def place(kind):
        found = places[kind]
        new = tin[lca(order[found[0] - 1], order[found[-1] - 1])] if found else 0
        if new != mark[kind]:
            if mark[kind]:
                add(mark[kind], -1)
            if new:
                add(new, 1)
            mark[kind] = new  # viz: mark

    for kind in range(1, n + 1):
        if places[kind]:
            place(kind)
    answers = []
    for what, v, c in events:
        if what == 1:
            old = herb[v]
            places[old].pop(bisect_left(places[old], tin[v]))
            insort(places[c], tin[v])
            herb[v] = c
            if not places[old]:
                place(old)
            place(c)
        else:
            answers.append(total(tin[v] + size[v] - 1) - total(tin[v] - 1))  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    herb = [0] + [int(x) for x in data[n + 1 : 2 * n + 1]]
    at = 2 * n + 1
    events = []
    for _ in range(q):
        what, v = int(data[at]), int(data[at + 1])
        at += 2
        c = 0
        if what == 1:
            c = int(data[at])
            at += 1
        events.append((what, v, c))
    print("\n".join(map(str, local_herbs(n, parent, herb, events))))


from bisect import bisect_left, insort

main()
