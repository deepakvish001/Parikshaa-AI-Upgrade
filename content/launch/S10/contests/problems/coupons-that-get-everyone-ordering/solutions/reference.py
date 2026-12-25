import sys


def cheapest_coupons(n, t, c, edges):
    # t[i] and c[i] for i = 1..n. edges is a list of pairs (a, b). Return the smallest total cost.
    friends = [[] for _ in range(n + 1)]
    for a, b in edges:
        friends[a].append(b)
        friends[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for v in order:
        for u in friends[v]:
            if u != parent[v]:
                parent[u] = v
                order.append(u)
    alone = [0] * (n + 1)
    helped = [0] * (n + 1)
    after = [0] * (n + 1)
    extra = [[] for _ in range(n + 1)]
    for v in reversed(order):
        more = sorted(extra[v])
        paid = c[v] + after[v]
        answer = []
        for help_from_parent in (0, 1):
            need = max(0, t[v] - help_from_parent)
            best = paid
            if need <= len(more):
                best = min(best, after[v] + sum(more[:need]))
            answer.append(best)
        alone[v], helped[v] = answer  # viz: node
        p = parent[v]
        if p:
            after[p] += helped[v]
            extra[p].append(alone[v] - helped[v])
    return alone[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = [0] + data[1:1 + n]
    c = [0] + data[1 + n:1 + 2 * n]
    rest = data[1 + 2 * n:]
    edges = list(zip(rest[::2], rest[1::2]))
    print(cheapest_coupons(n, t, c, edges))


main()
