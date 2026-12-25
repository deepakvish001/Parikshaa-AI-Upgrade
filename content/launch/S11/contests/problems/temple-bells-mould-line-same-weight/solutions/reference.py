import sys


def recast_cost(w, parent, orders):
    # w[0] and parent[i] are for moulds numbered from 1 (w[0] and parent[1] are 0).
    # orders holds (u, v, a, b); return the list of smallest costs.
    n = len(w) - 1
    values = sorted(set(w[1:]))
    place = {x: i for i, x in enumerate(values)}
    left, right, num, tot = [0], [0], [0], [0]
    top = len(values) - 1

    def add(old, lo, hi, at, weight):
        new = len(num)
        left.append(left[old])
        right.append(right[old])
        num.append(num[old] + 1)
        tot.append(tot[old] + weight)
        if lo < hi:
            mid = (lo + hi) // 2
            if at <= mid:
                left[new] = add(left[old], lo, mid, at, weight)
            else:
                right[new] = add(right[old], mid + 1, hi, at, weight)
        return new

    root = [0] * (n + 1)
    depth = [0] * (n + 1)
    up = [[0] * (n + 1) for _ in range(15)]
    for i in range(1, n + 1):
        f = parent[i]
        up[0][i] = f
        for j in range(1, 15):
            up[j][i] = up[j - 1][up[j - 1][i]]
        depth[i] = depth[f] + 1
        root[i] = add(root[f], 0, top, place[w[i]], w[i])
    costs = []
    for u, v, a, b in orders:
        x, y = u, v
        if depth[x] < depth[y]:
            x, y = y, x
        gap = depth[x] - depth[y]
        for j in range(15):
            if gap >> j & 1:
                x = up[j][x]
        if x != y:
            for j in range(14, -1, -1):
                if up[j][x] != up[j][y]:
                    x, y = up[j][x], up[j][y]
            x = parent[x]
        c, d, e, f = root[u], root[v], root[x], root[parent[x]]
        m = num[c] + num[d] - num[e] - num[f]
        total = tot[c] + tot[d] - tot[e] - tot[f]
        k = (m * b + a + b - 1) // (a + b)  # viz: rank
        lo, hi, below, low_sum = 0, top, 0, 0
        while lo < hi:
            mid = (lo + hi) // 2
            here = num[left[c]] + num[left[d]] - num[left[e]] - num[left[f]]
            if k <= here:  # viz: walk
                c, d, e, f, hi = left[c], left[d], left[e], left[f], mid
            else:
                k -= here
                below += here
                low_sum += tot[left[c]] + tot[left[d]] - tot[left[e]] - tot[left[f]]
                c, d, e, f, lo = right[c], right[d], right[e], right[f], mid + 1
        best = values[lo]
        costs.append(a * (best * below - low_sum) + b * (total - low_sum - best * (m - below)))
    return costs


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = [0] + data[2:2 + n]
    parent = [0, 0] + data[2 + n:1 + 2 * n]
    at = 1 + 2 * n
    orders = [tuple(data[i:i + 4]) for i in range(at, at + 4 * q, 4)]
    print("\n".join(map(str, recast_cost(w, parent, orders))))


main()
