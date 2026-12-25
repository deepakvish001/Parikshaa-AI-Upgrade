import sys


def pond_range(n, a, low, high, edges):
    # ponds are 1..n, a/low/high are 1-based. Return (smallest, largest) for pond 1, or None.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for u in order:
        for v in near[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    least_up = [0] * (n + 1)
    most_up = [0] * (n + 1)
    changed = True
    while changed:
        changed = False
        for v in order:
            il = im = ol = om = 0
            for c in near[v]:
                if c != parent[v]:
                    il += max(0, least_up[c])
                    im += max(0, most_up[c])
                    ol += max(0, -most_up[c])
                    om += max(0, -least_up[c])
            x = a[v] + il - min(a[v], om) - high[v]
            y = a[v] - ol + min(0, im - low[v])
            if x != least_up[v] or y != most_up[v]:
                least_up[v], most_up[v] = x, y
                changed = True
    in_least = [0] * (n + 1)
    in_most = [0] * (n + 1)
    out_least = [0] * (n + 1)
    out_most = [0] * (n + 1)
    for v in reversed(order):
        if out_least[v] > a[v] or in_least[v] > high[v]:  # viz: pond
            return None
        out = min(a[v], out_most[v])
        if v == 1:
            smallest = max(low[v], a[v] + in_least[v] - out)
            largest = min(high[v], a[v] + in_most[v] - out_least[v])
            return (smallest, largest) if smallest <= largest else None
        least = a[v] + in_least[v] - out - high[v]
        most = a[v] - out_least[v] + min(0, in_most[v] - low[v])
        p = parent[v]
        in_least[p] += max(0, least)
        in_most[p] += max(0, most)
        out_least[p] += max(0, -most)
        out_most[p] += max(0, -least)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = [0] + data[1:3 * n + 1:3]
    low = [0] + data[2:3 * n + 1:3]
    high = [0] + data[3:3 * n + 1:3]
    rest = data[3 * n + 1:]
    answer = pond_range(n, a, low, high, list(zip(rest[::2], rest[1::2])))
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
