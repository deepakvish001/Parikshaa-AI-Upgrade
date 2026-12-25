import sys


def farthest_after_cuts(n, cables, reports):
    # cables holds (x, y, len); reports holds (v, list of cable numbers). Return the answers.
    near = [[] for _ in range(n + 1)]
    for x, y, length in cables:
        near[x].append((y, length))
        near[y].append((x, length))
    parent = [0] * (n + 1)
    far = [0] * (n + 1)
    tin = [0] * (n + 1)
    order = []
    stack = [1]
    while stack:
        x = stack.pop()
        tin[x] = len(order)
        order.append(x)
        for y, length in near[x]:
            if y != parent[x]:
                parent[y] = x
                far[y] = far[x] + length
                stack.append(y)
    size_of = [1] * (n + 1)
    for x in reversed(order[1:]):
        size_of[parent[x]] += size_of[x]
    table = [[tin[parent[x]] for x in order]]
    width = 1
    while 2 * width <= n:
        row = table[-1]
        table.append(list(map(min, row[:-width], row[width:])))
        width *= 2

    def dist(a, b):
        if a == b:
            return 0
        lo, hi = tin[a], tin[b]
        if lo > hi:
            lo, hi = hi, lo
        lo += 1
        level = (hi - lo + 1).bit_length() - 1
        row = table[level]
        p = row[lo]
        other = row[hi - (1 << level) + 1]
        top = order[p if p < other else other]
        return far[a] + far[b] - 2 * far[top]

    size = 1
    while size < n:
        size *= 2
    ends = [None] * (2 * size)
    for i, x in enumerate(order):
        ends[size + i] = (x, x)
    for node in range(size - 1, 0, -1):
        left, right = ends[2 * node], ends[2 * node + 1]
        if left is None or right is None:
            ends[node] = left or right
            continue
        a, b = left
        c, d = right
        pairs = [(a, b), (c, d), (a, c), (a, d), (b, c), (b, d)]
        ends[node] = max(pairs, key=lambda p: dist(p[0], p[1]))

    answers = []
    for v, broken in reports:
        cut = []
        for j in broken:
            x, y, length = cables[j - 1]
            cut.append(y if parent[y] == x else x)
        cut.sort(key=tin.__getitem__)
        top = 1
        for c in cut[::-1]:
            if tin[c] <= tin[v] < tin[c] + size_of[c]:
                top = c  # viz: above
        start, stop = tin[top], tin[top] + size_of[top]
        ranges = []
        for c in cut:
            if start <= tin[c] < stop and c != top:
                ranges.append((start, tin[c]))  # viz: hole
                start = tin[c] + size_of[c]
        ranges.append((start, stop))
        best = 0
        for lo, hi in ranges:
            lo += size
            hi += size
            while lo < hi:
                if lo & 1:
                    a, b = ends[lo]
                    best = max(best, dist(v, a), dist(v, b))  # viz: block
                    lo += 1
                if hi & 1:
                    hi -= 1
                    a, b = ends[hi]
                    best = max(best, dist(v, a), dist(v, b))
                lo //= 2
                hi //= 2
        answers.append(best)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    cables = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    reports = []
    for _ in range(q):
        v, k = next(data), next(data)
        reports.append((v, [next(data) for _ in range(k)]))
    print(*farthest_after_cuts(n, cables, reports), sep="\n")


main()
