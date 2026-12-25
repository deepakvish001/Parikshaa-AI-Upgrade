import sys


def snow_totals(n, parent, events):
    # parent[v] for v = 2..n; events are (1, v, x, k) or (2, v). Return the totals of the type 2 events.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    order, stack = [], [1]
    while stack:
        v = stack.pop()
        order.append(v)
        stack.extend(kids[v])
    tin = [0] * (n + 1)
    size = [1] * (n + 1)
    deep = [0] * (n + 1)
    for i, v in enumerate(order, 1):
        tin[v] = i
        if v > 1:
            deep[v] = deep[parent[v]] + 1
    below = deep[:]
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
        below[parent[v]] += below[v]
    flat = [0] * (n + 2)
    slope = [0] * (n + 2)
    own = [0] * (n + 2)

    def add(tree, i, value):
        while i <= n:
            tree[i] += value
            i += i & -i

    def total(tree, i):
        result = 0
        while i:
            result += tree[i]
            i &= i - 1
        return result

    answers = []
    for event in events:
        v = event[1]
        first, after = tin[v], tin[v] + size[v]
        if event[0] == 1:
            x, k = event[2], event[3]
            base = x - k * deep[v]
            add(flat, first, base)  # viz: snow
            add(flat, after, -base)
            add(slope, first, k)
            add(slope, after, -k)
            add(own, first, size[v] * x + k * (below[v] - deep[v] * size[v]))
        else:
            above = size[v] * total(flat, first) + below[v] * total(slope, first)
            under = total(own, after - 1) - total(own, first - 1)
            answers.append(above + under)  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    at = n + 1
    events = []
    for _ in range(q):
        width = 4 if data[at] == "1" else 2
        events.append(tuple(int(x) for x in data[at : at + width]))
        at += width
    print("\n".join(map(str, snow_totals(n, parent, events))))


main()
