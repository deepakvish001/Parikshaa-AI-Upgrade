import sys


def cheapest_ropes(x, ropes):
    # x: positions of the posts, increasing. ropes: pairs (u, v), posts from 1. Return the cost.
    n = len(x)
    parent = list(range(n))

    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    degree = [0] * n
    for u, v in ropes:
        degree[u - 1] += 1
        degree[v - 1] += 1
        parent[find(u - 1)] = find(v - 1)
    total = 0
    crossing = 0
    for i in range(n - 1):
        crossing ^= degree[i] & 1  # viz: gap
        if crossing:
            total += x[i + 1] - x[i]
            parent[find(i)] = find(i + 1)
    used = [i for i in range(n) if degree[i]]
    links = sorted((x[b] - x[a], a, b) for a, b in zip(used, used[1:]) if b == a + 1)
    for length, a, b in links:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb  # viz: link
            total += 2 * length
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    x = data[2:2 + n]
    ropes = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(m)]
    print(cheapest_ropes(x, ropes))


main()
