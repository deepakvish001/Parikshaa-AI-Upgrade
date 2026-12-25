import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, k = next(d), next(d)
    parent = [0, 0] + [next(d) for _ in range(n - 1)]
    dist = [0, 0] + [next(d) for _ in range(n - 1)]
    have = [0] + [next(d) for _ in range(n)]
    room = [0] + [next(d) for _ in range(n)]
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)

    def surplus(top):
        order = [top]
        for u in order:
            order.extend(kids[u])
        sent = {}
        for u in reversed(order):
            total = have[u]
            for c in kids[u]:
                total += sent[c]
            sent[u] = total - room[u] if total > room[u] else 0
        return sent[top]

    cost = 0
    for v in range(2, n + 1):
        s = surplus(v)
        vans = 0
        if s:
            vans = (s - 1) // k + 1
        cost += vans * dist[v]
    print(cost, surplus(1))


main()
