import sys


def bridge_choices(n, trails, hikes):
    # trails and hikes hold pairs. Return a list with one count per hike.
    adj = [[] for _ in range(n + 1)]
    for a, b in trails:
        adj[a].append(b)
        adj[b].append(a)
    total = 2 * n + 1
    up = [0] * total
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    disc[1] = low[1] = 1
    clock = 1
    blocks = n
    held = []
    todo = [(1, 0, iter(adj[1]))]
    while todo:
        x, par, rest = todo[-1]
        for y in rest:
            if not disc[y]:
                clock += 1
                disc[y] = low[y] = clock
                held.append(y)
                todo.append((y, x, iter(adj[y])))
                break
            if y != par and disc[y] < low[x]:
                low[x] = disc[y]
        else:
            todo.pop()
            if par:
                if low[x] < low[par]:
                    low[par] = low[x]
                if low[x] >= disc[par]:
                    blocks += 1
                    up[blocks] = par
                    while True:
                        y = held.pop()
                        up[y] = blocks
                        if y == x:
                            break
    kids = [[] for _ in range(total)]
    for x in range(2, blocks + 1):
        kids[up[x]].append(x)
    order = [1]
    depth = [0] * total
    for x in order:
        for y in kids[x]:
            depth[y] = depth[x] + 1
            order.append(y)
    size = [0] * total
    weight = [0] * total
    for x in reversed(order):
        size[x] += x <= n
        weight[x] += 1
        size[up[x]] += size[x]
        weight[up[x]] += weight[x]
    heavy = [0] * total
    for x in order[1:]:
        p = up[x]
        if not heavy[p] or weight[x] > weight[heavy[p]]:
            heavy[p] = x
    head = [0] * total
    line = []
    where = [0] * total
    stack = [1]
    while stack:
        h = stack.pop()
        x = h
        while x:
            head[x] = h
            where[x] = len(line)
            line.append(x)
            stack.extend(y for y in kids[x] if y != heavy[x])
            x = heavy[x]

    def climb(x, k):
        while depth[x] - depth[head[x]] < k:
            k -= depth[x] - depth[head[x]] + 1
            x = up[head[x]]
        return line[where[x] - k]

    result = []
    for s, t in hikes:
        a, b = s, t
        while head[a] != head[b]:
            if depth[head[a]] > depth[head[b]]:
                a = up[head[a]]
            else:
                b = up[head[b]]
        meet = a if depth[a] < depth[b] else b
        rise = depth[s] - depth[meet]
        dist = rise + depth[t] - depth[meet]
        sides = 0  # viz: hike
        if dist >= 4:
            sides = 1
            for start, far, own in ((s, t, rise), (t, s, dist - rise)):
                near = climb(start, 1) if own >= 1 else climb(far, dist - 1)
                cut = climb(start, 2) if own >= 2 else climb(far, dist - 2)
                sides *= size[near] if up[near] == cut else n - size[cut]
        result.append(sides)
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    middle = 3 + 2 * m
    trails = list(zip(data[3:middle:2], data[4:middle:2]))
    hikes = list(zip(data[middle::2], data[middle + 1::2]))
    print(*bridge_choices(n, trails, hikes), sep="\n")


main()
