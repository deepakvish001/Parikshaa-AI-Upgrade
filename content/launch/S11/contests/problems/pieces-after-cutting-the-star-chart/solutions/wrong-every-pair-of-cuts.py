import sys
from bisect import bisect_left


def count_pieces(n, x1, y1, x2, y2):
    # Return the number of pieces of paper.
    heights = sorted(y1[i] for i in range(n) if y1[i] == y2[i])
    size = 1
    while size < len(heights):
        size *= 2
    active = [0] * (2 * size)
    group = [-1] * (2 * size)
    parent = list(range(n))
    crossings = 0

    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    def pull(node):
        a, b = 2 * node, 2 * node + 1
        active[node] = active[a] + active[b]
        if not active[a]:
            group[node] = group[b]
        elif not active[b]:
            group[node] = group[a]
        elif group[a] >= 0 and group[b] >= 0 and find(group[a]) == find(group[b]):
            group[node] = group[a]
        else:
            group[node] = -1

    def change(leaf, cut):
        node = size + leaf
        active[node] = 1 if cut >= 0 else 0
        group[node] = cut
        node //= 2
        while node:
            pull(node)
            node //= 2

    def cross(node, low, high, left, right, cut):
        nonlocal crossings
        if right <= low or high <= left or not active[node]:
            return
        if left <= low and high <= right and group[node] >= 0:
            crossings += active[node]
            a, b = find(cut), find(group[node])
            if a != b:
                parent[a] = b
            return
        mid = (low + high) // 2
        cross(2 * node, low, mid, left, right, cut)
        cross(2 * node + 1, mid, high, left, right, cut)
        pull(node)

    for i in range(n):
        for j in range(n):
            if y1[i] == y2[i] and x1[j] == x2[j] and x1[i] < x1[j] < x2[i] and y1[j] < y1[i] < y2[j]:
                crossings += 1
                a, b = find(i), find(j)
                if a != b:
                    parent[a] = b
    events = []
    for i in range(0):
        if y1[i] == y2[i]:
            events.append((x1[i], 0, i))
            events.append((x2[i], 1, i))
        else:
            events.append((x1[i], 2, i))
    events.sort()
    for x, kind, i in events:
        if kind == 2:
            cross(1, 0, size, bisect_left(heights, y1[i]), bisect_left(heights, y2[i]), i)  # viz: sweep
        else:
            change(bisect_left(heights, y1[i]), i if kind == 0 else -1)  # viz: sweep
    groups = sum(1 for i in range(n) if find(i) == i)
    return crossings - n + groups + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(count_pieces(n, data[1::4], data[2::4], data[3::4], data[4::4]))


main()
