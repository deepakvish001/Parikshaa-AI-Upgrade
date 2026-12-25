import sys


def longest_run(n, k, u, v, length, old):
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
    s = 1
    for turn in range(2):
        seen = [(s, 0, 0, 0)]
        for x, parent, far_x, bad in seen:
            for y, e in adj[x]:
                if y != parent and bad + old[e] <= k:
                    seen.append((y, x, far_x + length[e], bad + old[e]))
        deep = max(seen, key=lambda t: t[2])
        s = deep[0]
    return deep[2]
    best = 0
    used = [0] * (n + 1)
    far = [0] * (n + 1)
    todo = [1]
    while todo:
        whole = walk(todo.pop(), 0)
        c = centre_of(whole)
        gone[c] = True
        cap = min(k, len(whole)) + 1
        tree = [-1] * (cap + 1)
        i = 1
        while i <= cap:
            tree[i] = max(tree[i], 0)
            i += i & -i
        used[c] = far[c] = 0
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            branch = walk(b, c)
            for x in branch:
                used[x] = used[up[x]] + old[pe[x]]
                far[x] = far[up[x]] + length[pe[x]]
                i = min(k - used[x] + 1, cap)
                other = -1
                while i > 0:
                    if tree[i] > other:
                        other = tree[i]
                    i -= i & -i
                if other >= 0 and far[x] + other > best:
                    best = far[x] + other  # viz: join
            for x in branch:
                i = used[x] + 1
                if i <= k + 1:
                    while i <= cap:
                        if far[x] > tree[i]:
                            tree[i] = far[x]
                        i += i & -i
            todo.append(b)
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(longest_run(n, k, d[2::4], d[3::4], d[4::4], d[5::4]))


main()
