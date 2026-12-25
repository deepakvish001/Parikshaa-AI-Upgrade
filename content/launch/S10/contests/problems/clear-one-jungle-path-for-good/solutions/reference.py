import sys


def best_clearing(n, paths):
    # paths holds triples (u, v, w), path 1 first. Return (smallest sum, path number).
    total_nodes = 2 * n
    group = list(range(n + 1))
    top = list(range(total_nodes))
    up = [0] * total_nodes
    size = [0] + [1] * n + [0] * (n - 1)
    thick = [0] * total_nodes
    joins = []

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    node = n
    original = 0
    for w, i in sorted((p[2], i) for i, p in enumerate(paths)):
        u, v = paths[i][0], paths[i][1]
        a, b = find(u), find(v)
        left, right = top[a], top[b]
        node += 1
        up[left] = up[right] = node
        size[node] = size[left] + size[right]
        thick[node] = w
        original += w * size[left] * size[right]
        group[a] = b
        top[b] = node
        if size[left] <= size[right]:
            joins.append((i, w, left, u, right, v))
        else:
            joins.append((i, w, right, v, left, u))
    kids = [[] for _ in range(total_nodes)]
    for x in range(1, node):
        kids[up[x]].append(x)
    prefix = [0] * total_nodes
    head = [0] * total_nodes
    place = [0] * total_nodes
    chains = {node: [node]}
    head[node] = node
    for p in range(node, n, -1):
        a, b = kids[p]
        if size[a] < size[b]:
            a, b = b, a
        head[a] = head[p]
        head[b] = b
        place[a] = len(chains[head[p]])
        chains[head[p]].append(a)
        chains[b] = [b]
        prefix[a] = prefix[p] + thick[p] * (size[p] - size[a])
        prefix[b] = prefix[p] + thick[p] * (size[p] - size[b])

    saved, chosen = -1, 0
    for i, w, small, y, big, x in joins:
        gain = w * size[small] * size[big]
        below, at, count, z = 0, y, 1, 0
        while True:
            t = x
            while True:
                h = head[t]
                if h <= big and thick[h] <= z:
                    p = up[h]
                    if p and p <= big and thick[p] <= z:
                        t = p
                        continue
                    t = h
                else:
                    chain = chains[h]
                    lo, hi = 0, place[t]
                    while lo < hi:
                        mid = (lo + hi) // 2
                        c = chain[mid]
                        if c <= big and thick[c] <= z:
                            hi = mid
                        else:
                            lo = mid + 1
                    t = chain[lo]
                break
            below += count * (size[t] * z + prefix[t] - prefix[big])
            if at == small:
                break
            p = up[at]
            count, z, at = size[p] - size[at], thick[p], p
        gain -= below  # viz: best
        if gain > saved or (gain == saved and i < chosen):
            saved, chosen = gain, i
    return original - saved, chosen + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    paths = list(zip(data[1::3], data[2::3], data[3::3]))
    print(*best_clearing(data[0], paths))


main()
