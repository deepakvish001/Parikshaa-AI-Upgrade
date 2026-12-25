import sys


def groups(n, adj):
    # Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
    seen, low, ptr, comp = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [-1] * (n + 1)
    stack, timer, total = [], 0, 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        timer += 1
        seen[start] = low[start] = timer
        stack.append(start)
        work = [start]
        while work:
            u = work[-1]
            out, i = adj[u], ptr[u]
            if i < len(out):
                v = out[i]
                ptr[u] = i + 1
                if not seen[v]:
                    timer += 1
                    seen[v] = low[v] = timer
                    stack.append(v)
                    work.append(v)
                elif comp[v] < 0 and seen[v] < low[u]:
                    low[u] = seen[v]
            else:
                work.pop()
                if work and low[u] < low[work[-1]]:
                    low[work[-1]] = low[u]
                if low[u] == seen[u]:
                    while True:
                        x = stack.pop()
                        comp[x] = total
                        if x == u:
                            break
                    total += 1
    return comp, total
def best_walk(n, edges):
    # edges has pairs (u, v) for the paths u -> v. Return (best score, villages on every best walk).
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
    comp, total = groups(n, adj)
    size = [0] * total
    members = [[] for _ in range(total)]
    for x in range(1, n + 1):
        size[comp[x]] += 1
        members[comp[x]].append(x)
    down = [0] * total
    for c in range(total):
        below = 0
        for x in members[c]:
            for y in adj[x]:
                if comp[y] != c and down[comp[y]] > below:
                    below = down[comp[y]]
        down[c] = size[c] + below  # viz: group
    above = [0] * total
    up = [0] * total
    for c in range(total - 1, -1, -1):
        up[c] = size[c] + above[c]
        for x in members[c]:
            for y in adj[x]:
                d = comp[y]
                if d != c and up[c] > above[d]:
                    above[d] = up[c]
    best = max(down)
    used = [c for c in range(total) if up[c] + down[c] - size[c] == best]
    cover = [0] * (best + 1)
    for c in used:
        cover[up[c] - size[c]] += 1
        cover[up[c]] -= 1
    crowded = [0] * (best + 1)
    on = 0
    for i in range(best):
        on += cover[i]
        crowded[i + 1] = crowded[i] + (on > 1)
    forced = 0
    for gone in used:
        far = [0] * total
        for c in range(total):
            if c == gone:
                continue
            below = 0
            for x in members[c]:
                for y in adj[x]:
                    if comp[y] != c and far[comp[y]] > below:
                        below = far[comp[y]]
            far[c] = size[c] + below
        if max(far) < best:
            forced += size[gone]
    return best, forced


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rest = [int(x) for x in data[2:]]
    edges = list(zip(rest[0::2], rest[1::2]))
    print(*best_walk(n, edges))


main()
