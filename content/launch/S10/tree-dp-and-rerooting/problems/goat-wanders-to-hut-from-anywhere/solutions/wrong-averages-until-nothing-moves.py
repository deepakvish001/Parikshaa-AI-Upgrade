import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    huts = set(data[2:2 + k])
    near = [[] for _ in range(n + 1)]
    for i in range(2 + k, len(data), 4):
        u, v, t, w = data[i:i + 4]
        near[u].append((v, t, w))
        near[v].append((u, t, w))
    e = [0.0] * (n + 1)
    free = [u for u in range(1, n + 1) if u not in huts]
    moved = 1.0
    while moved > 1e-10:
        moved = 0.0
        for u in free:
            x = sum(w * (t + e[v]) for v, t, w in near[u]) / sum(w for _, _, w in near[u])
            moved = max(moved, abs(x - e[u]) / (1 + x))
            e[u] = x
    print(*["%.9f" % x for x in e[1:]])


main()
