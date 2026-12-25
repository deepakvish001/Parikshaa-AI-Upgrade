import sys


def pair_total(n, red, green):
    size = 60 * n + 3
    child = [0] * (2 * size)
    cnt = [0] * size
    used = 3  # node 1 is the red root, node 2 is the green root

    def add(node, value):
        nonlocal used
        cnt[node] += 1
        for b in range(29, -1, -1):
            slot = 2 * node + ((value >> b) & 1)
            node = child[slot]
            if not node:
                node = child[slot] = used
                used += 1
            cnt[node] += 1

    for i in range(n):
        add(1, red[i])  # viz: red
    for i in range(n):
        add(2, green[i])  # viz: green
    glows = []  # brightness of every pair made

    def match(u, v, b, glow):
        if not cnt[u] or not cnt[v]:
            return 0
        if b < 0:
            made = min(cnt[u], cnt[v])
            glows.extend([glow] * made)  # viz: pair
        else:
            u0, u1 = child[2 * u], child[2 * u + 1]
            v0, v1 = child[2 * v], child[2 * v + 1]
            high = glow | (1 << b)
            made = match(u0, v1, b - 1, high) + match(u1, v0, b - 1, high)
            made += match(u0, v0, b - 1, glow) + match(u1, v1, b - 1, glow)
        cnt[u] -= made
        cnt[v] -= made
        return made

    match(1, 2, 29, 0)
    return sum(glows)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    red = [int(x) for x in data[1:1 + n]]
    green = [int(x) for x in data[1 + n:]]
    print(pair_total(n, red, green))


main()
