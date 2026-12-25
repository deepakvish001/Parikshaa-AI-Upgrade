import sys


def sack_game(n, parent, sacks, k, events):
    # parent[i] for camps i = 2..n, sacks[i] for camps 1..n; events: (1, u, x) or (2, v, 0).
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[parent[i]].append(i)
    depth = [0] * (n + 1)
    enter = [0] * (n + 1)
    order = []
    stack = [1]
    while stack:
        u = stack.pop()
        enter[u] = len(order)
        order.append(u)
        for c in children[u]:
            depth[c] = depth[u] + 1
            stack.append(c)
    size = [1] * (n + 1)
    for u in reversed(order[1:]):
        size[parent[u]] += size[u]
    m = 2 * k
    # lane j (11 bits each) holds the answer for a store whose depth leaves remainder j
    pattern = [sum(1 << 11 * j for j in range(m)) for d in range(m)]
    tree = [0] * (n + 1)
    now = [0] * (n + 1)

    def change(u, x):
        value = (now[u] ^ x) * pattern[depth[u] % m]
        now[u] = x
        i = enter[u] + 1
        while i <= n:
            tree[i] ^= value
            i += i & -i

    def prefix(i):
        total = 0
        while i:
            total ^= tree[i]
            i &= i - 1
        return total

    for u in range(1, n + 1):
        change(u, sacks[u])
    winners = []
    own = now
    for kind, u, x in events:
        if kind == 1:
            change(u, x)  # viz: put
        else:
            block = prefix(enter[u] + size[u]) ^ prefix(enter[u])
            value = (block >> 11 * (depth[u] % m) & 2047) ^ own[u]
            winners.append("A" if value else "B")  # viz: game
    return "".join(winners)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, q, k = data[0], data[1], data[2]
    parent = [0, 0] + data[3:3 + n - 1]
    sacks = [0] + data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    events = []
    for _ in range(q):
        if data[at] == 1:
            events.append((1, data[at + 1], data[at + 2]))
            at += 3
        else:
            events.append((2, data[at + 1], 0))
            at += 2
    print(sack_game(n, parent, sacks, k, events))


main()
