import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    colour = data[1:n + 1]
    near = [[] for _ in range(n)]
    for u, v in zip(data[n + 1::2], data[n + 2::2]):
        near[u - 1].append(v - 1)
        near[v - 1].append(u - 1)
    codes = {}
    seen = {}
    for root in range(n):
        parent = [-1] * n
        order = [root]
        for v in order:
            for w in near[v]:
                if w != parent[v]:
                    parent[w] = v
                    order.append(w)
        part = [0] * n
        for v in reversed(order):
            key = (colour[v], tuple(sorted(part[w] for w in near[v] if w != parent[v])))
            part[v] = codes.setdefault(key, len(codes))
        seen[part[root]] = seen.get(part[root], 0) + 1
    print(len(seen), sum(1 for x in seen.values() if x == 1))


main()
