import sys


def best_routes(n, p, offers):
    # p[i] is the senior of worker i (p[1] = 0). offers holds (u, v, w). Return the best total.
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[p[i]] += size[i]
    enter, free = [1] * (n + 1), [2] * (n + 1)
    for i in range(2, n + 1):
        enter[i] = free[p[i]]
        free[p[i]] += size[i]
        free[i] = enter[i] + 1
    tree = [0] * (n + 2)

    def add(i, amount):
        while i <= n:
            tree[i] += amount
            i += i & -i

    ending = [[] for _ in range(n + 1)]
    for u, v, w in offers:
        ending[v].append((u, w))
    below = [0] * (n + 1)
    kept = [0] * (n + 1)
    total = 0
    for v in range(n, 0, -1):
        best = below[v]
        for u, w in ending[v]:
            i, path = u, 0
            while i != v:
                path += below[i] - kept[i]
                i = p[i]
            best = max(best, w + below[v] + path)  # viz: offer
        kept[v] = best
        if v > 1:
            below[p[v]] += best
            add(enter[v], below[v] - best)  # viz: keep
            add(enter[v] + size[v], best - below[v])
        total = best
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    offers = [tuple(rest[3 * i:3 * i + 3]) for i in range(m)]
    print(best_routes(n, p, offers))


main()
