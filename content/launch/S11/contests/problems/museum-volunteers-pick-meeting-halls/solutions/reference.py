import sys


def meeting_halls(n, parent, groups):
    # parent[i] is p_i for i = 2..n; groups is a list of lists of halls. Return a list of (total, halls).
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if not heavy[p] or size[i] > size[heavy[p]]:
            heavy[p] = i
    depth = [0] * (n + 1)
    head = [1] * (n + 1)
    tin = [0] * (n + 1)
    free = [1] * (n + 1)
    for i in range(2, n + 1):
        p = parent[i]
        depth[i] = depth[p] + 1
        head[i] = head[p] if heavy[p] == i else i
        tin[i] = free[p]
        free[p] += size[i]
        free[i] = tin[i] + 1

    def lca(a, b):
        while head[a] != head[b]:
            if depth[head[a]] < depth[head[b]]:
                b = parent[head[b]]
            else:
                a = parent[head[a]]
        return a if depth[a] < depth[b] else b

    below = [0] * (n + 1)
    answers = []
    for halls in groups:
        k = len(halls)
        order = sorted(halls, key=tin.__getitem__)
        for h in order:
            below[h] = 1
        keep = set(order)
        for i in range(k - 1):
            keep.add(lca(order[i], order[i + 1]))
        keep = sorted(keep, key=tin.__getitem__)
        total = 0
        same = 1
        for i in range(len(keep) - 1, 0, -1):
            v = keep[i]
            up = lca(keep[i - 1], v)
            s = below[v]
            below[up] += s
            length = depth[v] - depth[up]
            total += length * min(s, k - s)  # viz: edge
            if 2 * s == k:
                same += length
        for v in keep:
            below[v] = 0
        answers.append((total, same))
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    at = n + 1
    groups = []
    for _ in range(q):
        k = int(data[at])
        groups.append([int(x) for x in data[at + 1:at + 1 + k]])
        at += 1 + k
    for total, same in meeting_halls(n, parent, groups):
        print(total, same)


main()
