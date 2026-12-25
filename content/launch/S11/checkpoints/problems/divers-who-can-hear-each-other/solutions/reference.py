import sys


def count_partners(n, a, b, r):
    near = [[] for _ in range(n + 1)]
    for x, y in zip(a, b):
        near[x].append(y)
        near[y].append(x)
    reach = [0] + list(r)
    removed = [False] * (n + 1)
    parent = [0] * (n + 1)
    size = [0] * (n + 1)
    result = [0] * (n + 1)

    def process(nodes, sign):
        kept = [(d, reach[v] - d, v) for v, d in nodes if reach[v] >= d]
        kept.sort(reverse=True)
        waiting = sorted(((s, d) for d, s, v in kept), reverse=True)
        near_first = []
        p = 0
        for d, s, v in kept:
            while p < len(waiting) and waiting[p][0] >= d:
                insort(near_first, waiting[p][1])
                p += 1
            result[v] += sign * bisect_right(near_first, s)

    entries = [1]
    while entries:
        start = entries.pop()
        parent[start] = 0
        order = [start]
        for x in order:
            for y in near[x]:
                if y != parent[x] and not removed[y]:
                    parent[y] = x
                    order.append(y)
        total = len(order)
        for x in order:
            size[x] = 1
        middle = 0
        for x in reversed(order):
            if middle == 0 and 2 * size[x] >= total:
                middle = x
            if parent[x]:
                size[parent[x]] += size[x]
        removed[middle] = True
        everything = [(middle, 0)]
        for first in near[middle]:
            if removed[first]:
                continue
            branch = [(first, 1)]
            parent[first] = middle
            for x, d in branch:
                for y in near[x]:
                    if y != parent[x] and not removed[y]:
                        parent[y] = x
                        branch.append((y, d + 1))
            process(branch, -1)
            everything += branch
            entries.append(first)
        process(everything, 1)
        result[middle] -= 1  # viz: centre
    return result[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = data[1 : n + 1]
    a = data[n + 1 :: 2]
    b = data[n + 2 :: 2]
    print(*count_partners(n, a, b, r))


from bisect import bisect_right, insort

main()
