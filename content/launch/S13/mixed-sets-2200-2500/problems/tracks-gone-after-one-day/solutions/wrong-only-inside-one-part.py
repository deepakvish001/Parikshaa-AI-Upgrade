import sys


def flexible_pairs(n, m, x, y):
    # track i joins x[i] and y[i]
    roads = [[] for _ in range(n + 1)]
    for i in range(m):
        roads[x[i]].append((y[i], i))
        roads[y[i]].append((x[i], i))
    time, low, depth = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    parent, came, top = [0] * (n + 1), [-1] * (n + 1), [0] * (n + 1)
    turns = [False] * (n + 1)
    at = [iter(r) for r in roads]
    order = []
    for root in range(1, n + 1):
        if time[root]:
            continue
        time[root] = low[root] = len(order) + 1
        order.append(root)
        top[root] = root
        stack = [root]
        while stack:
            v = stack[-1]
            for w, i in at[v]:
                if i == came[v]:
                    continue
                if time[w] == 0:
                    order.append(w)
                    time[w] = low[w] = len(order)
                    parent[w], came[w], top[w] = v, i, root
                    depth[w] = depth[v] + 1
                    stack.append(w)
                    break
                low[v] = min(low[v], time[w])
                if (depth[v] - depth[w]) % 2 == 0:
                    turns[v] = True
            else:
                stack.pop()
                if parent[v]:
                    low[parent[v]] = min(low[parent[v]], low[v])
    part = [0] * (n + 1)
    odd = [False] * (n + 1)
    for v in order:
        part[v] = v if low[v] == time[v] else part[parent[v]]
        if turns[v]:
            odd[part[v]] = True
    group = [0] * (n + 1)
    all_size, even_size = [0] * (n + 1), [0] * (n + 1)
    for v in order:
        all_size[top[v]] += 1
        if not odd[part[v]]:
            p = parent[v]
            group[v] = group[p] if p and not odd[part[p]] else v
            even_size[group[v]] += 1  # viz: oasis
    sizes = [0] * (n + 1)
    for v in order:
        sizes[part[v]] += odd[part[v]]
    return sum(k * (k - 1) // 2 for k in sizes)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(flexible_pairs(data[0], data[1], data[2::2], data[3::2]))


main()
