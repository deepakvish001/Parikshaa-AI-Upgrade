import sys


def safest_pairs(n, cables):
    # cables is a list of (u, v). Return the largest number of safe pairs.
    adj = [[] for _ in range(n + 1)]
    for e, (u, v) in enumerate(cables):
        adj[u].append((v, e))
        adj[v].append((u, e))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    used = [-1] * (n + 1)
    at = [0] * (n + 1)
    tin[1] = low[1] = 1
    order = [1]
    stack = [1]
    while stack:
        v = stack[-1]
        if at[v] < len(adj[v]):
            u, e = adj[v][at[v]]
            at[v] += 1
            if e == used[v]:
                continue
            if tin[u]:
                if tin[u] < low[v]:
                    low[v] = tin[u]
            else:
                order.append(u)
                tin[u] = low[u] = len(order)
                par[u] = v
                used[u] = e
                stack.append(u)
        else:
            stack.pop()
            p = par[v]
            if p and low[v] < low[p]:
                low[p] = low[v]

    comp = [0] * (n + 1)
    size = []
    tree = []
    for v in order:
        if low[v] == tin[v]:
            comp[v] = len(size)
            size.append(0)
            tree.append([])
            if v != 1:
                above = comp[par[v]]
                tree[above].append(comp[v])
                tree[comp[v]].append(above)
        else:
            comp[v] = comp[par[v]]
        size[comp[v]] += 1  # viz: piece
    already = sum(s * (s - 1) // 2 for s in size)

    done = [False] * len(size)
    best = 0
    todo = [0]
    while todo:
        start = todo.pop()
        nodes = [(start, -1)]
        for v, p in nodes:
            for u in tree[v]:
                if u != p and not done[u]:
                    nodes.append((u, v))
        total = len(nodes)
        below = {v: 1 for v, _ in nodes}
        centre = -1
        heavy = {}
        for v, p in reversed(nodes):
            if centre < 0 and max(heavy.get(v, 0), total - below[v]) * 2 <= total:
                centre = v
            if p >= 0:
                below[p] += below[v]
                if below[v] > heavy.get(p, 0):
                    heavy[p] = below[v]
        done[centre] = True
        extra = size[centre]
        branches = []
        sums = set()
        for first in tree[centre]:
            if done[first]:
                continue
            todo.append(first)
            ends = []
            walk = [(first, centre, size[first], 0)]
            for v, p, s, q in walk:
                leaf = True
                for u in tree[v]:
                    if u != p and not done[u]:
                        leaf = False
                        walk.append((u, v, s + size[u], q + s * size[u]))
                if leaf and len(tree[v]) == 1:
                    ends.append((s, q))
                    sums.add(s)
            branches.append(ends)
        if not branches:
            continue
        xs = sorted(sums)
        count = len(xs)
        slope = [0] * (4 * count)
        base = [0] * (4 * count)
        for ends in branches:
            for s, q in ends:
                x = s
                lo, hi, node = 0, count - 1, 1
                top = 0
                while True:
                    value = slope[node] * x + base[node]
                    if value > top:
                        top = value
                    if lo == hi:
                        break
                    mid = (lo + hi) // 2
                    if x <= xs[mid]:
                        node, hi = 2 * node, mid
                    else:
                        node, lo = 2 * node + 1, mid + 1
                if top + q + extra * s > best:
                    best = top + q + extra * s
            for s, q in ends:
                a, b = s, q + extra * s
                lo, hi, node = 0, count - 1, 1
                while True:
                    mid = (lo + hi) // 2
                    x = xs[mid]
                    if a * x + b > slope[node] * x + base[node]:
                        slope[node], a = a, slope[node]
                        base[node], b = b, base[node]
                    if lo == hi:
                        break
                    if a * xs[lo] + b > slope[node] * xs[lo] + base[node]:
                        node, hi = 2 * node, mid
                    else:
                        node, lo = 2 * node + 1, mid + 1
    return already + best


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    cables = [(int(data[i]), int(data[i + 1])) for i in range(2, 2 * m + 2, 2)]
    print(safest_pairs(n, cables))


main()
