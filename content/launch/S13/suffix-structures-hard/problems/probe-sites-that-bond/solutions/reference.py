import sys


def build_sam(s):
    # State 0 is the empty pattern. ends[i] is the state of the prefix ending at i; order lists states by length.
    nxt, link, length, ends = [{}], [-1], [0], []
    last = 0
    for ch in s:
        cur = len(nxt)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = cur + 1
                nxt.append(nxt[q].copy())
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        ends.append(cur)
        last = cur
    order = sorted(range(len(nxt)), key=length.__getitem__)
    return nxt, link, length, ends, order


def bonding_pairs(s, a):
    # a[i] is the probe length of the site at s[i]. Return the number of pairs.
    n = len(s)
    _, link, length, ends, order = build_sam(s[::-1])
    m = len(link)
    probe = [0] * m  # the probe length of the site that ends at this node, 0 for none
    for j in range(n):
        probe[ends[j]] = a[n - 1 - j]
    weight = [1 if x else 0 for x in probe]
    for v in order[:0:-1]:
        weight[link[v]] += weight[v]
    heavy = [0] * m
    kids = [[] for _ in range(m)]
    start = [0] * m
    free = [1 if x else 0 for x in probe]  # the next free place in the part of each node
    line = [0] * n  # probe lengths, every subtree is one part of this list
    for v in order[1:]:
        up = link[v]
        kids[up].append(v)
        if not heavy[up] or weight[v] > weight[heavy[up]]:
            heavy[up] = v
        start[v] = free[up]
        free[up] += weight[v]
        free[v] += start[v]
        if probe[v]:
            line[start[v]] = probe[v]
    tree = [0] * (n + 1)
    pairs = 0
    for top in order[1:]:
        if heavy[link[top]] == top and link[top] or weight[top] == 1:
            continue
        path = [top]
        while heavy[path[-1]]:
            path.append(heavy[path[-1]])
        limit = length[path[-2]]  # no question on this path asks beyond this depth
        stored = []
        for v in reversed(path):
            depth = length[v]
            groups = [[probe[v]]] if probe[v] else []
            for c in kids[v]:
                if c != heavy[v]:
                    groups.append(line[start[c]:start[c] + weight[c]])
            for group in groups:
                short = [x for x in group if x < depth]
                if stored:
                    for x in short:
                        at = depth - x
                        while at:
                            pairs += tree[at]
                            at &= at - 1
                stored += short  # viz: group
                for x in short:
                    while x <= limit:
                        tree[x] += 1
                        x += x & -x
        for x in stored:
            while x <= limit:
                tree[x] = 0
                x += x & -x
    return pairs


def main():
    data = sys.stdin.read().split()
    print(bonding_pairs(data[1], [int(x) for x in data[2:]]))


main()
