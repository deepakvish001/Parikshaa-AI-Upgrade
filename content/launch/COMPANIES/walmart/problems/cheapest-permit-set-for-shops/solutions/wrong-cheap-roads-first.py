import sys


def min_permit_fee(n, need, shops, roads):
    # roads is a list of (u, v, mask). Return the smallest fee, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, mask in roads:
        graph[u].append((v, mask))
        graph[v].append((u, mask))

    def enough(have):
        seen = bytearray(n + 1)
        seen[1] = 1
        todo = [1]
        while todo:
            x = todo.pop()
            for y, mask in graph[x]:
                if not seen[y] and mask & have == mask:
                    seen[y] = 1
                    todo.append(y)
        return sum(seen[c] for c in shops) >= need

    boss = list(range(n + 1))
    def root(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x
    size = [0] * (n + 1)
    for c in shops:
        size[c] = 1
    if size[1] >= need:
        return 0
    total = 0
    for u, v, mask in sorted(roads, key=lambda r: r[2]):
        a, b = root(u), root(v)
        if a != b:
            boss[a] = b
            size[b] += size[a]
            total |= mask
            if size[root(1)] >= need:
                return total
    return -1
    have = 0
    for road in roads:
        have |= road[2]
    if not enough(have):
        return -1
    for bit in range(19, -1, -1):
        if have >> bit & 1:
            smaller = have ^ (1 << bit)
            ok = enough(smaller)  # viz: try
            if ok:
                have = smaller  # viz: drop
    return have


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, need = data[:4]
    shops = data[4:4 + s]
    it = iter(data[4 + s:])
    roads = list(zip(it, it, it))
    print(min_permit_fee(n, need, shops, roads))


main()
