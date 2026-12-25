import sys


def arrival_days(n, parent, v):
    # parent[u] for u = 2..n. Return the possible day numbers of station v, smallest first.
    kids = [[] for _ in range(n + 1)]
    for u in range(2, n + 1):
        kids[parent[u]].append(u)
    order = [1]
    for u in order:
        order.extend(kids[u])
    size = [1] * (n + 1)
    for u in reversed(order[1:]):
        size[parent[u]] += size[u]
    many = [0] * (n + 1)
    before, at = 0, v
    while at != 1:
        up = parent[at]
        for c in kids[up]:
            if c != at:
                many[size[c]] += 1  # viz: side
        at = up
        before += 1
    table = [False] * n
    table[0] = True
    for s in range(1, n + 1):
        for _ in range(many[s]):
            for i in range(n - 1, s - 1, -1):
                if table[i - s]:
                    table[i] = True
    return [before + 1 + i for i in range(n) if table[i]]


def main():
    data = sys.stdin.read().split()
    n, v = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    print(*arrival_days(n, parent, v))


main()
