import sys


def charge_counts(n, r, parent, length, queries):
    # parent[i] and length[i] describe the road above stop i, for i = 2..n.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    dist = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
        dist[i] = dist[parent[i]] + length[i]
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if not heavy[p] or size[i] > size[heavy[p]]:
            heavy[p] = i
    head = [1] * (n + 1)
    for i in range(2, n + 1):
        head[i] = head[parent[i]] if heavy[parent[i]] == i else i
    up = [[1] * (n + 1)]
    up[0][2:] = parent[2:n + 1]
    for j in range(1, levels):
        last = up[-1]
        up.append([last[x] for x in last])
    far = [1] * (n + 1)
    for v in range(2, n + 1):
        u = v
        for row in reversed(up):
            if dist[v] - dist[row[u]] <= r:
                u = row[u]
        far[v] = u
    jump = [far]
    for j in range(1, levels):
        last = jump[-1]
        jump.append([last[x] for x in last])
    answers = []
    for a, b in queries:
        x, y = a, b
        while head[x] != head[y]:
            if depth[head[x]] > depth[head[y]]:
                x = parent[head[x]]
            else:
                y = parent[head[y]]
        top = x if depth[x] < depth[y] else y
        low = dist[top]
        drives, ends = 0, []
        for x in (a, b):
            for j in range(levels - 1, -1, -1):
                if dist[jump[j][x]] > low:
                    x = jump[j][x]
                    drives += 1 << j  # viz: climb
            ends.append(x)
        rest = dist[ends[0]] + dist[ends[1]] - 2 * low
        if rest:
            drives += 1 if rest <= r else 2
        total = dist[a] + dist[b] - 2 * low
        answers.append(max(0, (total + r - 1) // r - 1))  # viz: top
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, r = next(data), next(data), next(data)
    parent = [0] * (n + 1)
    length = [0] * (n + 1)
    for i in range(2, n + 1):
        parent[i] = next(data)
        length[i] = next(data)
    queries = [(next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, charge_counts(n, r, parent, length, queries))))


main()
