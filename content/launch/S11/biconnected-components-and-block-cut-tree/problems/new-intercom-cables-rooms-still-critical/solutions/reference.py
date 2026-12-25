import sys


def critical_rooms(n, cables, added):
    # cables form a tree. Return the number of critical rooms after each added cable.
    near = [[] for _ in range(n + 1)]
    for u, v in cables:
        near[u].append(v)
        near[v].append(u)
    parent = [1] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                order.append(y)
    jump = [parent]
    for _ in range(15):
        last = jump[-1]
        jump.append([last[p] for p in last])
    groups = [len(near[x]) for x in range(n + 1)]
    critical = sum(1 for x in range(1, n + 1) if groups[x] > 1)
    link = list(range(n + 1))
    top = parent[:]

    def find(x):
        while link[x] != x:
            link[x] = link[link[x]]
            x = link[x]
        return x

    answers = []
    for u, v in added:
        x, y = u, v
        if depth[x] < depth[y]:
            x, y = y, x
        gap = depth[x] - depth[y]
        for k in range(16):
            if gap >> k & 1:
                x = jump[k][x]
        if x != y:
            for k in range(15, -1, -1):
                if jump[k][x] != jump[k][y]:
                    x = jump[k][x]
                    y = jump[k][y]
            x = parent[x]
        meet = x
        for end in (u, v):
            if end == meet:
                continue
            group = find(end)
            while depth[top[group]] > depth[meet]:
                room = top[group]
                above = find(room)
                link[group] = above  # viz: merge
                group = above
                groups[room] -= 1
                critical -= groups[room] == 1
        if u != meet and v != meet:
            a, b = find(u), find(v)
            if a != b:
                if depth[top[a]] < depth[top[b]]:
                    a, b = b, a
                link[a] = b
                groups[meet] -= 1
                critical -= groups[meet] == 1
        answers.append(critical)  # viz: tell
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    cables = [(next(data), next(data)) for _ in range(n - 1)]
    added = [(next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, critical_rooms(n, cables, added))))


main()
