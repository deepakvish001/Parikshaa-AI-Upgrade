import sys


def tie_ribbons(n, need, ropes):
    # need[i] for pole i (1-based); ropes is a list of (u, v). Return the pole of each rope, or None.
    have = [0] * (n + 1)
    pick = []
    for u, v in ropes:
        pole = v if have[u] == need[u] and have[v] != need[v] else u
        have[pole] ^= 1
        pick.append(pole)
    return pick if have[1:] == need[1:] else None
    links = [[] for _ in range(n + 1)]
    for j, (u, v) in enumerate(ropes):
        links[u].append((v, j))
        links[v].append((u, j))
    parent = [0] * (n + 1)
    up = [-1] * (n + 1)
    seen = [False] * (n + 1)
    order = []
    for root in range(1, n + 1):
        if seen[root]:
            continue
        seen[root] = True
        order.append(root)
        at = len(order) - 1
        while at < len(order):
            u = order[at]
            at += 1
            for v, j in links[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    up[v] = j
                    order.append(v)  # viz: join
    tree = [False] * len(ropes)
    for j in up:
        if j >= 0:
            tree[j] = True
    chosen = [0] * len(ropes)
    got = [0] * (n + 1)
    for j, (u, v) in enumerate(ropes):
        if not tree[j]:
            chosen[j] = u
            got[u] ^= 1
    for v in reversed(order):
        j = up[v]
        if j < 0:
            if got[v] != need[v]:
                return None
            continue
        pole = v if got[v] != need[v] else parent[v]
        chosen[j] = pole
        got[pole] ^= 1  # viz: give
    return chosen


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    need = [0] + data[2:2 + n]
    ropes = [(data[2 + n + 2 * j], data[3 + n + 2 * j]) for j in range(m)]
    chosen = tie_ribbons(n, need, ropes)
    if chosen is None:
        print("NO")
        return
    print("YES")
    if m:
        print(*chosen)


main()
