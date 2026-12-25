import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    triples = [data[3 + 3 * i:6 + 3 * i] for i in range(m + q)]
    big = 10**18
    free = [big] * (n + 1)
    used = [big] * (n + 1)
    free[1] = 0
    changed = True
    while changed:
        changed = False
        for i, (u, v, w) in enumerate(triples):
            if i < m:
                for layer in (free, used):
                    if layer[u] < big and layer[u] + w < layer[v]:
                        layer[v] = layer[u] + w
                        changed = True
            elif free[u] < big and free[u] - w < used[v]:
                used[v] = free[u] - w
                changed = True
    answer = min(free[n], used[n])
    print("IMPOSSIBLE" if answer == big else answer)


main()
