import sys
from bisect import bisect_left, bisect_right


def shared_rings(forward, queries):
    # forward[i] is where phone i forwards (forward[0] is unused). queries is a list of (u, t).
    n = len(forward) - 1
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[forward[i]] += 1
    peeled = [i for i in range(1, n + 1) if not waiting[i]]
    for x in peeled:
        y = forward[x]
        waiting[y] -= 1
        if not waiting[y]:
            peeled.append(y)
    size = [1] * (n + 1)
    children = [[] for _ in range(n + 1)]
    for x in peeled:
        size[forward[x]] += size[x]
        children[forward[x]].append(x)
    depth = [0] * (n + 1)
    phase = [0] * (n + 1)
    roots = []
    groups = 0
    for start in range(1, n + 1):
        if waiting[start] != 1 or phase[start]:
            continue
        ring = [start]
        while forward[ring[-1]] != start:
            ring.append(forward[ring[-1]])
        for place, x in enumerate(ring):
            waiting[x] = 2
            phase[x] = groups + 1
            roots.append((x, place, groups, len(ring)))
        groups += len(ring)
    asked = [[] for _ in range(n + 1)]
    for i, (u, t) in enumerate(queries):
        asked[u].append(i)
    key = [0] * (n + 1)
    tin = [0] * (n + 1)
    levels = [[] for _ in range(n + 1)]
    node_at = []
    path = [0] * (n + 1)
    target = [0] * len(queries)
    for root, place, base, length in roots:
        stack = [root]
        while stack:
            x = stack.pop()
            d = depth[x]
            tin[x] = len(node_at)
            node_at.append(x)
            levels[d].append(tin[x])
            path[d] = x
            key[x] = base + (place - d) % length  # viz: visit
            for i in asked[x]:
                t = queries[i][1]
                if t < d:
                    target[i] = path[d - t]
            for c in children[x]:
                depth[c] = d + 1
                stack.append(c)
    same = [[] for _ in range(groups)]
    for level in levels:
        for moment in level:
            x = node_at[moment]
            same[key[x]].append(depth[x])
    answers = []
    for i, (u, t) in enumerate(queries):
        d = depth[u]
        if t < d:
            v = target[i]
            level = levels[d]
            count = bisect_left(level, tin[v] + size[v]) - bisect_left(level, tin[v])
        else:
            count = bisect_right(same[key[u]], t)
        answers.append(count)  # viz: answer
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    forward = [0] + data[2:2 + n]
    queries = [(data[i], data[i + 1]) for i in range(2 + n, 2 + n + 2 * q, 2)]
    print(*shared_rings(forward, queries), sep="\n")


main()
