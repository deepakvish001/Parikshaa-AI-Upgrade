import sys


def steady_moment(n, to):
    # to[1..n] is the next server, to[0] is unused. Return (t, busy).
    pointed = [0] * (n + 1)
    for v in range(1, n + 1):
        pointed[to[v]] += 1
    layer = [v for v in range(1, n + 1) if pointed[v] == 0]
    t = 0
    left = n
    while layer:
        t += 1
        left -= len(layer)
        after = []
        for v in layer:
            u = to[v]
            pointed[u] -= 1  # viz: drop
            if pointed[u] == 0:
                after.append(u)
        layer = after
    return n - left, left


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*steady_moment(n, [0] + data[1:]))


main()
