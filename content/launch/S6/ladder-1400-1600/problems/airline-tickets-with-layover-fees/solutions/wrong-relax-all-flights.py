import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    fee = data[2:2 + n]
    rest = data[2 + n:]
    best = [None] * n
    best[0] = 0
    changed = True
    while changed:
        changed = False
        for i in range(m):
            u, v, p = rest[3 * i] - 1, rest[3 * i + 1] - 1, rest[3 * i + 2]
            if best[u] is None:
                continue
            cost = best[u] + p + (fee[u] if u != 0 else 0)
            if best[v] is None or cost < best[v]:
                best[v] = cost
                changed = True
    print(*[-1 if x is None else x for x in best])


main()
