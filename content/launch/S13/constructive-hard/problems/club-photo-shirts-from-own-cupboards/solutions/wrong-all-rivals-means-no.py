import sys


def pick_shirts(n, rivals, shirts):
    # rivals[i] and shirts[i] are lists, members count from 0. Return the colours, or [] if there is no way.
    wear = [0] * n

    def reach(root, a=-1, b=-1):
        # everybody linked to root without a and b, near ones first
        seen = [False] * (n + 1)
        seen[a] = seen[b] = seen[root] = True
        order = [root]
        for v in order:
            for w in rivals[v]:
                if not seen[w]:
                    seen[w] = True
                    order.append(w)
        return order

    def dress(order):
        for v in order:
            used = [wear[w] for w in rivals[v]]
            wear[v] = next(c for c in shirts[v] if c not in used)  # viz: dress
        return wear

    for v in range(n):
        if len(shirts[v]) > len(rivals[v]):
            return dress(reach(v)[::-1])
    if len(rivals[0]) == n - 1 and n > 3 and min(map(len, rivals)) == n - 1:
        return []
    for u in range(n):
        for v in rivals[u]:
            for c in shirts[u]:
                if c not in shirts[v]:
                    wear[u] = c
                    return dress(reach(v, u)[::-1])

    # all sets are the same, and everybody has the same number of rivals
    if len(rivals[0]) == n - 1:
        return []
    if len(rivals[0]) == 2:
        return dress(reach(0)) if n % 2 == 0 else []
    root, far = next((r, u) for r in rivals[0] for u in rivals[r] if u != 0 and u not in rivals[0])
    order = reach(root, 0, far)
    if len(order) == n - 2:
        wear[0] = wear[far] = shirts[0][0]
        return dress(order[::-1])
    for y in rivals[0]:
        for z in rivals[0]:
            if y < z and z not in rivals[y]:
                order = reach(0, y, z)
                if len(order) == n - 2:
                    wear[y] = wear[z] = shirts[0][0]
                    return dress(order[::-1])
    return []


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    rivals = [[] for _ in range(n)]
    for i in range(m):
        x, y = data[2 + 2 * i] - 1, data[3 + 2 * i] - 1
        rivals[x].append(y)
        rivals[y].append(x)
    at = 2 + 2 * m
    shirts = []
    for _ in range(n):
        shirts.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    print(*(pick_shirts(n, rivals, shirts) or [-1]))


main()
