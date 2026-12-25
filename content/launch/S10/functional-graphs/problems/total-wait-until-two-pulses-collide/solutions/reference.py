import sys


def collision_sums(n, to):
    # to[i] for i = 1..n. Return (pairs that collide, sum of their collision minutes).
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[to[i]] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    height = [0] * (n + 1)
    heavy = [0] * (n + 1)
    children = [[] for _ in range(n + 1)]
    for v in order:
        w = to[v]
        children[w].append(v)
        if heavy[w] == 0 or height[v] + 1 > height[w]:
            height[w] = height[v] + 1
            heavy[w] = v
        waiting[w] -= 1
        if waiting[w] == 0:
            order.append(w)
    loop_len = [0] * (n + 1)
    place = [0] * (n + 1)
    base = [0] * (n + 1)
    loop_nodes = []
    classes = 0
    for s in range(1, n + 1):
        if waiting[s] and not loop_len[s]:
            ring = [s]
            x = to[s]
            while x != s:
                ring.append(x)
                x = to[x]
            for i, x in enumerate(ring):
                loop_len[x], place[x], base[x] = len(ring), i, classes
                loop_nodes.append(x)
            classes += len(ring)
    depth = [0] * (n + 1)
    root = list(range(n + 1))
    outside = [False] * (n + 1)
    for v in reversed(order):
        outside[v] = True
        depth[v] = depth[to[v]] + 1
        root[v] = root[to[v]]
    at_depth = [[] for _ in range(n + 1)]
    for v in range(1, n + 1):
        at_depth[depth[v]].append(v)
    seen = [0] * classes
    pairs = total = 0
    for level in at_depth:
        for v in level:
            r = root[v]
            c = base[r] + (place[r] - depth[v]) % loop_len[r]
            pairs += seen[c]
            total += depth[v] * seen[c]  # viz: pair
            seen[c] += 1
    tin = [0] * (n + 1)
    stack = [c for x in loop_nodes for c in children[x] if outside[c]]
    timer = 0
    while stack:
        v = stack.pop()
        tin[v] = timer
        timer += 1
        for c in children[v]:
            if c != heavy[v]:
                stack.append(c)
        if heavy[v]:
            stack.append(heavy[v])
    count = [0] * (timer + 1)
    same = [0] * (n + 1)
    for u in order:
        at = tin[u]
        count[at] = 1
        for c in children[u]:
            if c != heavy[u]:
                other = tin[c]
                for i in range(height[c] + 1):
                    a, b = count[at + 1 + i], count[other + i]
                    same[u] += a * b
                    count[at + 1 + i] = a + b
        total -= same[u]
        same[to[u]] += same[u]
    return pairs, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*collision_sums(n, [0] + data[1:]))


main()
