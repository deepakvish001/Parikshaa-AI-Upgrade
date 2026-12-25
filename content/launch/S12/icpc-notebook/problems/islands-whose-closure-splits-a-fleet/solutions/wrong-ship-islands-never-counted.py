import sys


def block_cut(n, channels):
    near = [[] for _ in range(n + 1)]
    for u, v in channels:
        near[u].append(v)
        near[v].append(u)
    tree = [[] for _ in range(n + 1)]
    low = [0] * (n + 1)
    seen = [0] * (n + 1)
    seen[1] = low[1] = clock = 1
    stack = [1]
    work = [(1, 0, iter(near[1]))]
    while work:
        x, p, rest = work[-1]
        for y in rest:
            if not seen[y]:
                clock += 1
                seen[y] = low[y] = clock
                stack.append(y)
                work.append((y, x, iter(near[y])))
                break
            if seen[y] < low[x]:
                low[x] = seen[y]
        else:
            work.pop()
            if not p:
                continue
            if low[x] < low[p]:
                low[p] = low[x]
            if low[x] >= seen[p]:
                block = len(tree)
                tree.append([p])
                tree[p].append(block)
                while True:
                    y = stack.pop()
                    tree[y].append(block)
                    tree[block].append(y)
                    if y == x:
                        break
    return tree


def splitters(n, channels, fleets):
    # channels holds (u, v), fleets holds lists of islands. Return one count per fleet.
    tree = block_cut(n, channels)
    size_all = len(tree)
    mark = [1 if x <= n and len(tree[x]) > 1 else 0 for x in range(size_all)]
    parent = [0] * size_all
    depth = [0] * size_all
    above = [0] * size_all
    above[1] = mark[1]
    tin = [0] * size_all
    size = [1] * size_all
    order = []
    stack = [1]
    while stack:
        x = stack.pop()
        tin[x] = len(order)
        order.append(x)
        for y in tree[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                above[y] = above[x] + mark[y]
                stack.append(y)
    heavy = [0] * size_all
    for x in reversed(order[1:]):
        p = parent[x]
        size[p] += size[x]
        if not heavy[p] or size[x] > size[heavy[p]]:
            heavy[p] = x
    head = [0] * size_all
    for x in order:
        if not head[x]:
            y = x
            while y:
                head[y] = x
                y = heavy[y]

    def meet(u, v):
        while head[u] != head[v]:
            if depth[head[u]] < depth[head[v]]:
                u, v = v, u
            u = parent[head[u]]
        return u if depth[u] < depth[v] else v

    answers = []
    for fleet in fleets:
        k = len(fleet)
        if k < 2:
            answers.append(0)
            continue
        ships = sorted(fleet, key=tin.__getitem__)
        walk = 0
        for i in range(k):
            u, v = ships[i - 1], ships[i]
            walk += above[u] + above[v] - 2 * above[meet(u, v)]
        top = meet(ships[0], ships[-1])
        total = walk // 2 + mark[top]
        for i, x in enumerate(ships):
            if mark[x]:
                total -= 1
            continue
            if x == top:
                if meet(ships[1], ships[-1]) != x:
                    total -= 1
            elif i == k - 1 or tin[ships[i + 1]] >= tin[x] + size[x]:
                total -= 1  # viz: end
        answers.append(total)  # viz: fleet
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    channels = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    at = 3 + 2 * m
    fleets = []
    for _ in range(q):
        k = data[at]
        fleets.append(data[at + 1:at + 1 + k])
        at += 1 + k
    for value in splitters(n, channels, fleets):
        print(value)


main()
