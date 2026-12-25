import sys


def open_levels(n, parent, value):
    # parent and value are 1-indexed; parent[1] is 0. Return a list of (total, levels) for rooms 1..n.
    height = [1] * (n + 1)
    tall = [0] * (n + 1)
    below = [[] for _ in range(n + 1)]
    for v in range(n, 1, -1):
        p = parent[v]
        below[p].append(v)
        if height[v] + 1 > height[p]:
            height[p] = height[v] + 1
            tall[p] = v
    # A room and its tall child share one array; place 0 is the deepest level.
    base = [0] * (n + 1)
    used = 0
    for v in range(1, n + 1):
        if v > 1 and tall[parent[v]] == v:
            base[v] = base[parent[v]]
        else:
            base[v] = used
            used += height[v]
    total = [0] * n
    best = [0] * n
    levels = [0] * n
    answer = [(0, 0)] * n
    for v in range(n, 0, -1):
        start = base[v]
        top = start + height[v] - 1
        changed = 0
        for c in below[v]:
            if c == tall[v]:
                continue
            h = height[c]
            other = base[c] + h - 1
            for t in range(h):
                total[top - 1 - t] += total[other - t]
            if h > changed:
                changed = h
        for i in range(top - changed, top):
            if i > start and best[i - 1] >= 0:
                best[i] = total[i] + best[i - 1]  # viz: fix
                levels[i] = levels[i - 1] + 1
            else:
                best[i] = total[i]
                levels[i] = 1
        total[top] = value[v]
        deeper = best[top - 1] if top > start else 0
        best[top] = value[v] + max(deeper, 0)
        levels[top] = levels[top - 1] + 1 if deeper >= 0 and top > start else 1
        answer[v - 1] = (best[top], levels[top])  # viz: open
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    value = [0] + data[n:]
    for total, levels in open_levels(n, parent, value):
        print(total, levels)


main()
