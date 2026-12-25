import sys


def deepest_switch(n, parent, days):
    # days is a list of (m, points). Return one point per day.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    size = [1] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    for i in range(n, 1, -1):
        size[parent[i]] += size[i]
    order = [0] * (n + 1)
    free = [1] * (n + 1)
    for i in range(2, n + 1):
        p = parent[i]
        order[i] = free[p]
        free[p] += size[i]
        free[i] = order[i] + 1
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
    for m, points in days:
        line = sorted(points, key=order.__getitem__)  # viz: sort
        best = 1
        for i in range(len(line) - m + 1):
            top = meet(line[i], line[i + m - 1])
            if depth[top] > depth[best] or (depth[top] == depth[best] and top < best):
                best = top  # viz: better
        answers.append(best)  # viz: end
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1
    days = []
    for _ in range(q):
        k, m = data[at], data[at + 1]
        days.append((m, data[at + 2:at + 2 + k]))
        at += k + 2
    print("\n".join(map(str, deepest_switch(n, parent, days))))


main()
