import sys


def pipe_loads(n, k, u, v, length):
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
    load = [0] * (n - 1)
    far = [0] * (n + 1)
    have = [0] * (n + 1)
    todo = [1]
    while todo:
        c = centre_of(walk(todo.pop(), 0))
        gone[c] = True
        far[c] = 0
        every = [0]
        arms = []
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            branch = walk(b, c)
            for x in branch:
                far[x] = far[up[x]] + length[pe[x]]
            own = sorted(far[x] for x in branch)
            every += own
            arms.append((branch, own))
            todo.append(b)
        every.sort()
        for branch, own in arms:
            for x in branch:
                room = k - far[x]
                have[x] = bisect.bisect_right(every, room) - bisect.bisect_right(own, room)
            for x in reversed(branch):
                load[pe[x]] += have[x]  # viz: up
                if up[x] != c:
                    have[up[x]] += have[x]
    return load


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(*pipe_loads(n, k, d[2::3], d[3::3], d[4::3]))


import bisect

main()
