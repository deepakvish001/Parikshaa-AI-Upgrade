import sys


def test_poles(n, parent, length, queries):
    # parent[i] and length[i] describe the cable above pole i. Return a list of poles.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    dist = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
        dist[i] = dist[parent[i]] + length[i]
    up = [[1, 1] + parent[2:]]
    for k in range(1, levels):
        prev = up[-1]
        up.append([prev[p] for p in prev])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        d = depth[a] - depth[b]
        for k in range(levels):
            if d >> k & 1:
                a = up[k][a]
        if a == b:
            return a
        for k in range(levels - 1, -1, -1):
            if up[k][a] != up[k][b]:
                a, b = up[k][a], up[k][b]
        return up[0][a]

    answers = []
    for u, v in queries:
        top = meet(u, v)
        total = dist[u] + dist[v] - 2 * dist[top]
        from_u = 2 * (dist[u] - dist[top]) >= total
        start = u if from_u else v
        x = start
        for k in range(levels - 1, -1, -1):
            y = up[k][x]
            if 2 * (dist[start] - dist[y]) <= total: x = y  # viz: jump
        above = up[0][x]
        here = total - 2 * (dist[start] - dist[x])
        next_gap = 2 * (dist[start] - dist[above]) - total
        if above != x and (next_gap < here or (next_gap == here and not from_u)):
            x = above
        answers.append(x)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    length = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    rest = list(map(int, data[max(2, 2 * n):]))
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, test_poles(n, parent, length, queries))))


main()
