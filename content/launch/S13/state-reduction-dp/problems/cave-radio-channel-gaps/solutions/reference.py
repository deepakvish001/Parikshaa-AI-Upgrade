import sys


def least_power(n, power, tunnels):
    # power is indexed 1..n, tunnels is a list of (u, v, gap). Return the smallest total power.
    near = [[] for _ in range(n + 1)]
    size = [1] * (n + 1)  # channels 1..size[v] are enough for cave v
    for u, v, gap in tunnels:
        near[u].append((v, gap))
        near[v].append((u, gap))
        size[u] += 2 * gap - 1
        size[v] += 2 * gap - 1
    parent = [0] * (n + 1)
    wall = [0] * (n + 1)
    order = [1]
    for v in order:
        for u, gap in near[v]:
            if u != parent[v]:
                parent[u] = v
                wall[u] = gap
                order.append(u)
    base = [0] * (n + 1)
    extra = [None] + [[0] * (size[v] + 1) for v in range(1, n + 1)]
    for v in reversed(order):
        w, high = power[v], size[v]
        table = [w * c + x for c, x in enumerate(extra[v])]
        extra[v] = None
        table[0] = 1 << 60
        lowest = min(table)
        p, gap = parent[v], wall[v]
        base[p] += base[v] + lowest  # viz: hand
        if p == 0:
            break
        left = table[:]   # left[c]: smallest of channels 1..c
        for c in range(1, high + 1):
            if left[c - 1] < left[c]:
                left[c] = left[c - 1]
        right = table + [1 << 60] * gap  # right[c]: smallest of channels c..high
        for c in range(high - 1, 0, -1):
            if right[c + 1] < right[c]:
                right[c] = right[c + 1]
        row = extra[p]
        for c in range(1, min(size[p], high + gap - 1) + 1):
            a = left[c - gap] if c > gap else 1 << 60
            b = right[c + gap] if c + gap <= high else 1 << 60
            row[c] += (a if a < b else b) - lowest
    return base[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    power = [0] + data[1:n + 1]
    rest = data[n + 1:]
    print(least_power(n, power, list(zip(rest[::3], rest[1::3], rest[2::3]))))


main()
