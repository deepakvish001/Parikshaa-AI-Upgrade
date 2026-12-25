import sys
import math


def count_pairs(n, trails):
    # trails is a list of (a, b): a one-way trail from a to b. Return the number of pairs.
    out = [[] for _ in range(n + 1)]
    for a, b in trails:
        out[a].append(b)
    order = [0] * (n + 1)
    low = [0] * (n + 1)
    zone = [0] * (n + 1)
    nxt = [0] * (n + 1)
    stack = []
    zones = []
    clock = 0
    for s in range(1, n + 1):
        if order[s]:
            continue
        clock += 1
        order[s] = low[s] = clock
        stack.append(s)
        path = [s]
        while path:
            u = path[-1]
            if nxt[u] < len(out[u]):
                v = out[u][nxt[u]]
                nxt[u] += 1
                if not order[v]:
                    clock += 1
                    order[v] = low[v] = clock
                    stack.append(v)
                    path.append(v)
                elif not zone[v] and order[v] < low[u]:
                    low[u] = order[v]
                continue
            path.pop()
            if path and low[u] < low[path[-1]]:
                low[path[-1]] = low[u]
            if low[u] == order[u]:
                members = []
                while True:
                    w = stack.pop()
                    zone[w] = len(zones) + 1
                    members.append(w)
                    if w == u:
                        break
                zones.append(members)
    level = [-1] * (n + 1)
    total = 0
    for members in zones:
        if len(members) < 2:
            continue
        root = members[-1]
        level[root] = 0
        queue = [root]
        g = 0
        for u in queue:
            for v in out[u]:
                if zone[v] != zone[root]:
                    continue
                if level[v] < 0:
                    level[v] = level[u] + 1
                    queue.append(v)
                g = math.gcd(g, level[u] + 1 - level[v])  # viz: trail
        for start in members:
            depth = {start: 0}
            walk = [start]
            for u in walk:
                for v in out[u]:
                    if zone[v] == zone[root]:
                        if v not in depth:
                            depth[v] = depth[u] + 1
                            walk.append(v)
                        g = math.gcd(g, depth[u] + 1 - depth[v])
        count = [0] * g
        for u in members:
            count[level[u] % g] += 1
        total += sum(c * (c - 1) // 2 for c in count)
    return total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    trails = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(count_pairs(n, trails))


main()
