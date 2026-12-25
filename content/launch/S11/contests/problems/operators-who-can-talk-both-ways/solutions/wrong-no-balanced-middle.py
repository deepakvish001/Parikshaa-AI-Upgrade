import sys
from bisect import bisect_right, insort


def count_pairs(items):
    # items: (range, depth). Pairs with d1 + d2 <= both ranges.
    items.sort(reverse=True)
    seen = []
    total = 0
    for reach, d in items:
        total += bisect_right(seen, reach - d)
        insort(seen, d)
    return total


def talking_pairs(n, r, edges):
    # r[1..n] are the ranges, edges the tunnels. Return the number of pairs.
    near = [[] for _ in range(n + 1)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    gone = bytearray(n + 1)
    up = [0] * (n + 1)
    size = [0] * (n + 1)
    pairs = 0
    todo = [1]
    while todo:
        root = todo.pop()
        order = [root]
        up[root] = 0
        for v in order:
            for to in near[v]:
                if to != up[v] and not gone[to]:
                    up[to] = v
                    order.append(to)
        for v in order:
            size[v] = 1
        total = len(order)
        for v in reversed(order):
            if 2 * size[v] >= total:
                break
            size[up[v]] += size[v]
        centre = root
        gone[centre] = 1
        items = [(r[centre], 0)]
        for start in near[centre]:
            if gone[start]:
                continue
            todo.append(start)
            layer = [(start, centre)]
            d = 1
            branch = []
            while layer:
                below = []
                for x, came in layer:
                    branch.append((r[x], d))
                    for to in near[x]:
                        if to != came and not gone[to]:
                            below.append((to, x))
                layer = below
                d += 1
            items += branch
            pairs -= count_pairs(branch)
        pairs += count_pairs(items)  # viz: centre
    return pairs


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = [0] + data[1:n + 1]
    rest = iter(data[n + 1:])
    print(talking_pairs(n, r, list(zip(rest, rest))))


main()
