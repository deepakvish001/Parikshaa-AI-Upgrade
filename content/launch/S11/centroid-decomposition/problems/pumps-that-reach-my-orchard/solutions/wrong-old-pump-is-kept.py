import sys


def reaching_pumps(n, u, v, type, x, r):
    adj = [[] for _ in range(n + 1)]
    for e in range(n - 1):
        adj[u[e]].append((v[e], e))
        adj[v[e]].append((u[e], e))
    gone = [False] * (n + 1)
    up = [0] * (n + 1)
    pe = [0] * (n + 1)
    size = [0] * (n + 1)

    def walk(root, parent):
        up[root] = parent
        part = [root]
        for x in part:
            for y, e in adj[x]:
                if y != up[x] and not gone[y]:
                    up[y] = x
                    pe[y] = e
                    part.append(y)
        return part

    def centre_of(part):
        for x in part:
            size[x] = 1
        for x in reversed(part):
            if 2 * size[x] >= len(part):
                return x
            size[up[x]] += size[x]
    above = [[] for _ in range(n + 1)]
    trees = [[0]]
    far = [0] * (n + 1)
    todo = [1]
    while todo:
        part = walk(todo.pop(), 0)
        size_here = len(part)
        c = centre_of(part)
        gone[c] = True
        whole = len(trees)
        trees.append([0] * (size_here + 1))
        above[c].append((whole, 0, 0))
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            far[c] = 0
            branch = walk(b, c)
            own = len(trees)
            trees.append([0] * (len(branch) + 2))
            for y in branch:
                far[y] = far[up[y]] + 1
                above[y].append((whole, own, far[y]))
            todo.append(b)

    def put(at, reach, sign):
        for whole, own, d in above[at]:
            left = reach - d
            if left < 0:
                continue
            for g in (whole, own):
                if g:
                    tree = trees[g]
                    size_g = len(tree) - 1
                    i = size_g - min(left, size_g - 1)
                    while i <= size_g:
                        tree[i] += sign
                        i += i & -i

    def covering(g, d):
        tree = trees[g]
        i = len(tree) - 1 - d
        total = 0
        while i > 0:
            total += tree[i]
            i &= i - 1
        return total

    now = [-1] * (n + 1)
    answers = []
    for kind, at, reach in zip(type, x, r):
        if kind == 3:
            total = 0
            for whole, own, d in above[at]:
                total += covering(whole, d)
                if own:
                    total -= covering(own, d)
            answers.append(total)
        else:
            if now[at] >= 0 and kind == 2:
                put(at, now[at], -1)
            now[at] = reach if kind == 1 else -1
            if now[at] >= 0:
                put(at, now[at], 1)
        live = now[at]  # viz: event
    return answers


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q = next(d), next(d)
    u, v, type, x, r = [], [], [], [], []
    for _ in range(n - 1):
        u.append(next(d))
        v.append(next(d))
    for _ in range(q):
        kind = next(d)
        type.append(kind)
        x.append(next(d))
        r.append(next(d) if kind == 1 else 0)
    print(*reaching_pumps(n, u, v, type, x, r), sep="\n")


main()
