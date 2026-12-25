import sys


def felt_heat(n, parent, ops):
    # parent[i] is p_i for i >= 2. ops holds (1, u, v, x) and (2, w). Return the answers.
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    depth = [0] * (n + 1)
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if not heavy[p] or size[i] > size[heavy[p]]:
            heavy[p] = i
    head = [0] * (n + 1)
    pos = [0] * (n + 1)
    used = 0
    for i in range(1, n + 1):
        if i > 1:
            depth[i] = depth[parent[i]] + 1
            if heavy[parent[i]] == i:
                continue
        v = i
        while v:
            head[v] = i
            used += 1
            pos[v] = used
            v = heavy[v]
    tree = [0] * (n + 2)
    light = [0] * (n + 1)

    def add(left, right, x):
        for i, d in ((left, x), (right + 1, -x)):
            while i <= n:
                tree[i] += d
                i += i & -i

    def value(v):
        i, total = pos[v], 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    answers = []
    for op in ops:
        if op[0] == 1:
            _, u, v, x = op
            while head[u] != head[v]:
                if depth[head[u]] < depth[head[v]]:
                    u, v = v, u
                top = head[u]
                add(pos[top], pos[u], x)
                light[parent[top]] += x  # viz: climb
                u = parent[top]
            if pos[u] > pos[v]:
                u, v = v, u
            add(pos[u], pos[v], x)  # viz: last
            if u == head[u] and u > 1:
                light[parent[u]] += x
        else:
            w = op[1]
            total = value(w) + light[w]
            if w > 1 and head[w] != w:
                total += value(parent[w])
            if heavy[w]:
                total += value(heavy[w])
            answers.append(total)  # viz: feel
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    parent = [0, 0] + data[2:n + 1]
    ops = []
    at = n + 1
    for _ in range(q):
        width = 4 if data[at] == 1 else 2
        ops.append(tuple(data[at:at + width]))
        at += width
    print("\n".join(map(str, felt_heat(n, parent, ops))))


main()
