import sys


def tie_ribbons(n, need, ropes):
    # need[i] for pole i (1-based); ropes is a list of (u, v). Return the pole of each rope, or None.
    links = [[] for _ in range(n + 1)]
    for j, (u, v) in enumerate(ropes):
        links[u].append((v, j))
        links[v].append((u, j))
    pick = [u for u, v in ropes]
    wrong = [0] * (n + 1)
    for i in range(1, n + 1):
        wrong[i] = need[i]
    for pole in pick:
        wrong[pole] ^= 1
    for start in range(1, n + 1):
        if not wrong[start]:
            continue
        came = {start: None}
        queue = [start]
        at = 0
        goal = 0
        while at < len(queue):
            u = queue[at]
            at += 1
            if u != start and wrong[u]:
                goal = u
                break
            for v, j in links[u]:
                if v not in came:
                    came[v] = (u, j)
                    queue.append(v)
        if not goal:
            return None
        wrong[start] = wrong[goal] = 0
        while came[goal] is not None:
            u, j = came[goal]
            pick[j] = ropes[j][0] + ropes[j][1] - pick[j]
            goal = u
    return pick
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
