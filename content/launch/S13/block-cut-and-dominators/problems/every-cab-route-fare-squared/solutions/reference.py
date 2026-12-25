import sys


M = 998244353


def shift(g, d):
    # the group after a length d is added to every route in it
    c, s, q = g
    return c, (s + d * c) % M, (q + 2 * d * s + d * d * c) % M


def plus(a, b):
    return (a[0] + b[0]) % M, (a[1] + b[1]) % M, (a[2] + b[2]) % M


def glue(a, b):
    # sum of (x + y)^2 for every x in one group and every y in the other
    return a[2] * b[0] + 2 * a[1] * b[1] + a[0] * b[2]


def total_fare(n, roads):
    # roads is a list of triples (u, v, w). Return the sum modulo 998244353.
    near = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        near[u].append((v, w))
        near[v].append((u, w))
    up, above, when = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    order, stack = [1], [1]
    when[1] = 1
    left = [iter(x) for x in near]
    while stack:
        v = stack[-1]
        for x, w in left[v]:
            if not when[x]:
                order.append(x)
                when[x], up[x], above[x] = len(order), v, w
                stack.append(x)
                break
        else:
            stack.pop()
    group = [(1, 0, 0)] * (n + 1)  # count, sum, sum of squares of the routes going down
    on_ring = [False] * (n + 1)  # is the road to the parent on a ring?
    for x in order:
        for v, _ in near[x]:
            if when[v] < when[x] and v != up[x]:  # this road closes a ring with top v
                y = x
                while y != v:
                    on_ring[y] = True
                    y = up[y]
    total = 0
    for v in reversed(order):
        parts = []
        for x, w in near[v]:
            if when[x] < when[v]:
                continue
            if up[x] != v:  # a ring whose top is v and whose last crossing is x
                ring, y = [], x
                while y != v:
                    ring.append((y, w))
                    w += above[y]
                    y = up[y]
                part = back = ahead = (0, 0, 0)
                for y, p in ring:
                    one, two = shift(group[y], p), shift(group[y], w - p)
                    total += glue(back, one) + glue(ahead, two)  # viz: ring
                    back, ahead = plus(back, shift(group[y], -p)), plus(ahead, one)
                    part = plus(part, plus(one, two))
                parts.append(part)
        for x, w in near[v]:
            if up[x] == v and not on_ring[x]:
                parts.append(shift(group[x], w))
        for part in parts:
            total += glue(group[v], part)
            group[v] = plus(group[v], part)  # viz: join
    return total % M


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(total_fare(data[0], list(zip(data[2::3], data[3::3], data[4::3]))))


main()
