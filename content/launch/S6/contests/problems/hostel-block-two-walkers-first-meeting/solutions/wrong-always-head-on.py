import sys


def meet_times(n, parent, q, a, b, s, c, d, t):
    # parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. Return q answers.
    depth = [0] * (n + 1)
    first = [1] * (n + 1)
    for i in range(2, n + 1):
        first[i] = parent[i]
        depth[i] = depth[parent[i]] + 1
    up = [first]
    for _ in range(1, n.bit_length()):
        last = up[-1]
        up.append([last[last[i]] for i in range(n + 1)])

    def lca(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        gap, level = depth[x] - depth[y], 0
        while gap:
            if gap & 1:
                x = up[level][x]
            gap >>= 1
            level += 1
        if x == y:
            return x
        for row in reversed(up):
            if row[x] != row[y]:
                x, y = row[x], row[y]
        return first[x]

    def dist(x, y):
        return depth[x] + depth[y] - 2 * depth[lca(x, y)]

    def join(x, y, z):
        return max(lca(x, y), lca(x, z), lca(y, z), key=depth.__getitem__)

    answers = []
    for j in range(q):
        u, v = a[j], b[j]
        x = join(u, v, c[j])
        y = join(u, v, d[j])
        meet = -1
        if x != y or dist(c[j], x) + dist(x, d[j]) == dist(c[j], d[j]):  # viz: shared
            to_x, to_y = dist(u, x), dist(u, y)
            bina = t[j] + dist(c[j], x)
            if False:
                pass
            else:
                aman = s[j] + min(to_x, to_y)
                if to_x < to_y:
                    bina = t[j] + dist(c[j], y)
                length = abs(to_x - to_y)
                if abs(aman - bina) <= length:
                    meet = aman + bina + length
        answers.append(meet)  # viz: night
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    print(*meet_times(n, parent, q, *(rest[k::6] for k in range(6))), sep="\n")


main()
