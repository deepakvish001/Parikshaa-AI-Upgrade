import sys


def first_meet(n, to, queries):
    # to[i] is where the trail from clearing i leads (1-based). Return one answer per (a, b).
    indeg = [0] * (n + 1)
    for v in range(1, n + 1):
        indeg[to[v]] += 1
    order = [v for v in range(1, n + 1) if indeg[v] == 0]
    for v in order:
        indeg[to[v]] -= 1
        if indeg[to[v]] == 0:
            order.append(to[v])
    depth = [0] * (n + 1)
    loop = [0] * (n + 1)
    place = [0] * (n + 1)
    size = [0] * (n + 1)
    for v in range(1, n + 1):
        if indeg[v] > 0 and loop[v] == 0:
            u, k = v, 0
            while loop[u] == 0:
                loop[u] = v
                place[u] = k
                k += 1
                u = to[u]
            size[v] = k
    for v in reversed(order):
        depth[v] = depth[to[v]] + 1
        loop[v] = loop[to[v]]
        place[v] = place[to[v]]
    up = [to]
    for _ in range(16):
        last = up[-1]
        up.append([last[x] for x in last])

    def walk(v, steps):
        level = 0
        while steps:
            if steps & 1:
                v = up[level][v]
            steps >>= 1
            level += 1
        return v

    out = []
    for a, b in queries:
        meet = -1
        if loop[a] == loop[b]:
            da, db = depth[a], depth[b]
            early = db - da
            if 0 <= early < da and walk(a, early) == walk(b, 2 * early):
                meet = early
            else:
                length = size[loop[a]]
                start = max(da, (db + 1) // 2)
                want = (place[a] - da) - (place[b] - db)
                meet = start + (want - start) % length
        out.append(meet)  # viz: ask
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    to = [0] + [int(x) for x in data[2:n + 2]]
    rest = [int(x) for x in data[n + 2:]]
    queries = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, first_meet(n, to, queries))))


main()
