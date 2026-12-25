import sys


def cheapest_speakers(n, p, q, corridors):
    near = [[] for _ in range(n + 1)]
    for u, v in corridors:
        near[u].append(v)
        near[v].append(u)
    up = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != up[x]:
                up[y] = x
                order.append(y)
    big = 10**12
    state = [None] * (n + 1)
    for x in reversed(order):
        only, heard = 0, big
        quiet, quiet_got = 0, big
        none4, got4 = 0, big
        any_small, any_big = 0, 0
        for y in near[x]:
            if y == up[x]:
                continue
            a, b, c, d, e = state[y]
            heard = min(heard + min(c, d), only + d, big)
            only = min(only + c, big)
            quiet_got = min(quiet_got + min(b, c, d), quiet + b, big)
            quiet = min(quiet + min(c, d), big)
            got4 = min(got4 + min(b, c, d, e), none4 + e, big)
            none4 = min(none4 + min(b, c, d), big)
            any_small = min(any_small + min(b, c, d, e), big)
            any_big += min(a, b, c, d, e)
        small = min(any_small + p[x], got4)
        state[x] = (quiet_got, only, heard, small, any_big + q[x])  # viz: room
    return min(state[1][2:])


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[1:n + 1]]
    q = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    rest = data[2 * n + 1:]
    corridors = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(n - 1)]
    print(cheapest_speakers(n, p, q, corridors))


main()
