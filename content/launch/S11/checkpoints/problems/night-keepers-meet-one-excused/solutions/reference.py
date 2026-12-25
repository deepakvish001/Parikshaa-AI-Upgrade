import sys


def meeting_times(n, edges, posts, queries):
    # edges: (u, v) pairs; posts[0] is keeper 1's spot; queries: (l, r). Return a list of times.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    depth = [0] * (n + 1)
    tin = [0] * (n + 1)
    order = []
    stack = [(1, 0)]
    while stack:
        x, up = stack.pop()
        tin[x] = len(order)
        order.append(depth[x])
        for y in near[x]:
            if y != up:
                depth[y] = depth[x] + 1
                stack.append((y, x))
    low = [order]
    k = 1
    while 2 * k <= n:
        row = low[-1]
        low.append(list(map(min, row[:-k], row[k:])))
        k *= 2
    at = [tin[s] for s in posts]
    deep = [depth[s] for s in posts]

    def dist(i, j):
        a, b = at[i], at[j]
        if a == b:
            return 0
        if a > b:
            a, b = b, a
        h = (b - a).bit_length() - 1
        row = low[h]
        x, y = row[a + 1], row[b - (1 << h) + 1]
        return deep[i] + deep[j] - 2 * (x if x < y else y) + 2

    def join(one, two):
        if one is None:
            return two
        if two is None:
            return one
        best = one if one[0] >= two[0] else two
        for i in (one[1], one[2]):
            for j in (two[1], two[2]):
                d = dist(i, j)
                if d > best[0]:
                    best = (d, i, j)
        return best

    m = len(posts)
    table = [[(0, i, i) for i in range(m)]]
    k = 1
    while 2 * k <= m:
        row = table[-1]
        table.append([join(row[i], row[i + k]) for i in range(m - 2 * k + 1)])
        k *= 2

    def block(l, r):
        if l > r:
            return None
        h = (r - l + 1).bit_length() - 1
        return join(table[h][l], table[h][r - (1 << h) + 1])

    times = []
    for l, r in queries:
        l, r = l - 1, r - 1
        time = 0
        if l < r:
            far = block(l, r)
            first = join(block(l, far[1] - 1), block(far[1] + 1, r))
            second = join(block(l, far[2] - 1), block(far[2] + 1, r))
            time = (min(first[0], second[0]) + 1) // 2
        times.append(time)  # viz: meet
    return times


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, m, q = next(data), next(data), next(data)
    edges = [(next(data), next(data)) for _ in range(n - 1)]
    posts = [next(data) for _ in range(m)]
    queries = [(next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, meeting_times(n, edges, posts, queries))))


main()
