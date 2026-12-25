import sys


def terminal_earnings(n, u, v, a, b):
    # Track i joins u[i] and v[i]; a[i] for one terminal end, b[i] for two. Return n + 1 numbers.
    adj = [[] for _ in range(n + 1)]
    for x, y, one, two in zip(u, v, a, b):
        adj[x].append((y, one, two))
        adj[y].append((x, one, two))
    parent = [0] * (n + 1)
    edge = [(0, 0)] * (n + 1)
    order = [1]
    for x in order:
        for y, one, two in adj[x]:
            if y != parent[x]:
                parent[y] = x
                edge[y] = (one, two)
                order.append(y)
    none = -10**18
    off = [[0, none] for _ in range(n + 1)]
    on = [[none, 0] for _ in range(n + 1)]

    def merge(p, q):
        if len(p) > len(q):
            p, q = q, p
        out = [none] * (len(p) + len(q) - 1)
        m = len(q)
        for i, base in enumerate(p):
            out[i:i + m] = [s if s > t + base else t + base for s, t in zip(out[i:i + m], q)]
        return out

    for c in reversed(order[1:]):
        p = parent[c]
        one, two = edge[c]
        below_off = [max(x, y + one) for x, y in zip(off[c], on[c])]  # viz: child
        below_on = [max(x + one, y + two) for x, y in zip(off[c], on[c])]
        off[p] = merge(off[p], below_off)  # viz: join
        on[p] = merge(on[p], below_on)
    return [max(x, y) for x, y in zip(off[1], on[1])]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*terminal_earnings(data[0], data[1::4], data[2::4], data[3::4], data[4::4]))


main()
