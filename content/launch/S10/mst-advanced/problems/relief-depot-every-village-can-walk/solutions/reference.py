import sys


def depot_cost(n, m, s, c, u, v, w):
    # s[0] and c[0] belong to village 1. Return the smallest total cost.
    parent = list(range(n + 1))
    low = [0] + list(c)
    done = [False] * (n + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    roads = sorted(range(m), key=w.__getitem__)
    total = e = 0
    for limit, j in sorted((s[j], j + 1) for j in range(n)):
        while e < m and w[roads[e]] <= limit:
            a, b = find(u[roads[e]]), find(v[roads[e]])
            e += 1
            if a != b:
                parent[b] = a
                low[a] = min(low[a], low[b])
                done[a] = done[a] or done[b]
        r = find(j)  # viz: village
        if not done[r]:
            done[r] = True
            total += low[r]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = 2 + 2 * n
    print(depot_cost(n, m, data[2:2 + n], data[2 + n:t], data[t::3], data[t + 1::3], data[t + 2::3]))


main()
