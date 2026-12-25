import sys


def shared_hub(n, parent, events):
    # parent[i] is the parent of junction i (i = 2..n); events is a list of (t, v). Return the answers of t = 2.
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[parent[i]] += size[i]
    first = [0] * (n + 1)
    order = [1]
    below = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        below[parent[i]].append(i)
    for x in order:
        order.extend(below[x])
    for where, x in enumerate(order):
        first[x] = where
    width = 1
    while width < n:
        width *= 2
    low = [n + 1] * (2 * width)
    many = [1] * (2 * width)
    add = [0] * (2 * width)
    for x in range(n):
        low[width + x] = 0

    def pull(node):
        a, b = low[2 * node], low[2 * node + 1]
        if a < b:
            low[node], many[node] = a + add[node], many[2 * node]
        elif b < a:
            low[node], many[node] = b + add[node], many[2 * node + 1]
        else:
            low[node], many[node] = a + add[node], many[2 * node] + many[2 * node + 1]

    for node in range(width - 1, 0, -1):
        pull(node)

    def apply(node, delta):
        low[node] += delta
        add[node] += delta

    def change(left, right, delta):
        l, r = left + width, right + width + 1
        while l < r:
            if l & 1:
                apply(l, delta)
                l += 1
            if r & 1:
                r -= 1
                apply(r, delta)
            l >>= 1
            r >>= 1
        for node in (left + width, right + width):
            node >>= 1
            while node:
                pull(node)
                node >>= 1

    def ask(left, right):
        l, r = left + width, right + width + 1
        parts = []
        while l < r:
            if l & 1:
                parts.append(l)
                l += 1
            if r & 1:
                r -= 1
                parts.append(r)
            l >>= 1
            r >>= 1
        best, total = None, 0
        for node in parts:
            value = low[node]
            up = node >> 1
            while up:
                value += add[up]
                up >>= 1
            if best is None or value < best:
                best, total = value, many[node]
            elif value == best:
                total += many[node]
        return total

    opened = [False] * (n + 1)
    answers = []
    for t, v in events:
        left, right = first[v], first[v] + size[v] - 1
        if t == 1:
            opened[v] = not opened[v]
            change(left, right, 1 if opened[v] else -1)  # viz: flip
        else:
            answers.append(ask(left, right))  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    events = [(data[i], data[i + 1]) for i in range(n + 1, n + 1 + 2 * q, 2)]
    print("\n".join(map(str, shared_hub(n, parent, events))))


main()
