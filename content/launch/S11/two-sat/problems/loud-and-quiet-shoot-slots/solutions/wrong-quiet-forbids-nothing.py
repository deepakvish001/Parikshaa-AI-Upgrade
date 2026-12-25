import sys


def components(graph):
    size = len(graph)
    index = [0] * size
    low = [0] * size
    comp = [-1] * size
    stack = []
    clock = 0
    found = 0
    for root in range(size):
        if index[root]:
            continue
        clock += 1
        index[root] = low[root] = clock
        stack.append(root)
        path = [(root, iter(graph[root]))]
        while path:
            x, rest = path[-1]
            for y in rest:
                if not index[y]:
                    clock += 1
                    index[y] = low[y] = clock
                    stack.append(y)
                    path.append((y, iter(graph[y])))
                    break
                if comp[y] < 0 and index[y] < low[x]:
                    low[x] = index[y]
            else:
                path.pop()
                if path and low[x] < low[path[-1][0]]:
                    low[path[-1][0]] = low[x]
                if low[x] == index[x]:
                    while True:
                        y = stack.pop()
                        comp[y] = found
                        if y == x:
                            break
                    found += 1
    return comp


def book_slots(n, crews):
    # crews[i] = (s1, t1, s2, t2, loud). Return n letters A or B, or "" if there is no way.
    m = 2 * n
    start, end, loud = [0] * m, [0] * m, [0] * m
    for i, (a, b, c, d, noisy) in enumerate(crews):
        start[2 * i], end[2 * i], loud[2 * i] = a, b, noisy
        start[2 * i + 1], end[2 * i + 1], loud[2 * i + 1] = c, d, noisy
    order = sorted(range(m), key=start.__getitem__)
    begins = [start[p] for p in order]
    leaves = 1
    while leaves < m:
        leaves *= 2
    graph = [[] for _ in range(m + 4 * leaves)]

    def node(tree, k):
        if k < leaves:
            return m + 2 * (tree * leaves + k)
        if k - leaves >= m:
            return -1
        p = order[k - leaves]
        return p if tree == 0 or loud[p] else -1

    def arrow(a, b):
        graph[a].append(b)
        graph[b ^ 1].append(a ^ 1)

    for tree in (0, 1):
        for k in range(2, 2 * leaves):
            child = node(tree, k)
            if child >= 0:
                arrow(child, node(tree, k // 2))
    for at, p in enumerate(order):
        tree = 0 if loud[p] else 1
        lo = leaves + at + 1 if loud[p] else 2 * leaves
        hi = leaves + bisect_right(begins, end[p])  # viz: block
        while lo < hi:
            if lo & 1:
                other = node(tree, lo)
                if other >= 0:
                    arrow(p, other ^ 1)
                lo += 1
            if hi & 1:
                hi -= 1
                other = node(tree, hi)
                if other >= 0:
                    arrow(p, other ^ 1)
            lo //= 2
            hi //= 2
    comp = components(graph)
    for x in range(0, len(graph), 2):
        if comp[x] == comp[x + 1]:
            return ""
    return "".join("A" if comp[2 * i] < comp[2 * i + 1] else "B" for i in range(n))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crews = [tuple(data[1 + 5 * i:6 + 5 * i]) for i in range(n)]
    plan = book_slots(n, crews)
    print("YES\n" + plan if plan else "NO")


from bisect import bisect_right

main()
