import sys


def extra_road(n, m, s, x, a, b):
    # Kilns are 1..n, x[0] belongs to kiln 1. Track j joins a[j] and b[j].
    parent = list(range(n + 1))

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    degree = [0] * (n + 1)
    for u, v in zip(a, b):
        degree[u] += 1
        degree[v] += 1
        old, new = parent[u], parent[v]
        parent = [new if p == old else p for p in parent]
    need = [v for v in range(1, n + 1) if degree[v] or v == s]
    total = 0
    odd = 0
    spare = []
    for u, v in zip(need, need[1:]):
        odd += degree[u] % 2
        gap = x[v - 1] - x[u - 1]
        if odd % 2:
            total += gap  # viz: once
            parent[root(u)] = root(v)
        else:
            spare.append((gap, u, v))  # viz: later
    for gap, u, v in sorted(spare):
        if root(u) != root(v):
            parent[root(u)] = root(v)
            total += 2 * gap  # viz: twice
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m, s = data[0], data[1], data[2]
    x = data[3:n + 3]
    a = data[n + 3::2]
    b = data[n + 4::2]
    print(extra_road(n, m, s, x, a, b))


main()
