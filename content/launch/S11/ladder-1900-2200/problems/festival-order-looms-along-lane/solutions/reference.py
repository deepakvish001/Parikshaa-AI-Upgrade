import sys


def biggest_order(n, parent, reach, questions):
    # parent[i] and reach[i] are for house i, 1..n. questions holds (u, v, c).
    values = sorted(set(reach[1:]))
    rank = {x: i for i, x in enumerate(values)}
    top = len(values) - 1
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    head = [1] * (n + 1)
    depth = [0] * (n + 1)
    left, right, count = [0], [0], [0]
    roots = [0] * (n + 1)
    for v in range(1, n + 1):
        p = parent[v]
        if v > 1:
            head[v] = head[p] if heavy[p] == v else v
            depth[v] = depth[p] + 1
        at = rank[reach[v]]
        old = roots[p]
        lo, hi = 0, top
        roots[v] = len(count)
        while True:
            count.append(count[old] + 1)
            if lo == hi:
                left.append(0)
                right.append(0)
                break
            mid = (lo + hi) >> 1
            if at <= mid:
                left.append(len(count))
                right.append(right[old])
                old, hi = left[old], mid
            else:
                left.append(left[old])
                right.append(len(count))
                old, lo = right[old], mid + 1
    out = []
    for u, v, c in questions:
        x, y = u, v
        while head[x] != head[y]:
            if depth[head[x]] < depth[head[y]]:
                x, y = y, x
            x = parent[head[x]]
        meet = x if depth[x] < depth[y] else y
        a, b, d, e = roots[u], roots[v], roots[meet], roots[parent[meet]]
        lo, hi = 0, top
        above = best = 0
        while lo < hi:
            mid = (lo + hi) >> 1
            here = above + count[right[a]] + count[right[b]] - count[right[d]] - count[right[e]]
            fit = values[mid + 1] // c
            if here <= fit:
                best = max(best, here)
                above = here
                a, b, d, e, hi = left[a], left[b], left[d], left[e], mid  # viz: low
            else:
                best = max(best, fit)
                a, b, d, e, lo = right[a], right[b], right[d], right[e], mid + 1  # viz: high
        here = above + count[a] + count[b] - count[d] - count[e]
        out.append(max(best, min(here, values[lo] // c)))  # viz: done
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    reach = [0] + data[2:n + 2]
    parent = [0, 0] + data[n + 2:2 * n + 1]
    at = 2 * n + 1
    questions = [tuple(data[at + 3 * i: at + 3 * i + 3]) for i in range(q)]
    print(*biggest_order(n, parent, reach, questions), sep="\n")


main()
