import sys


def highest_reach(n, parent, events):
    # parent[v] for v = 2..n; events is a list of (type, v). Return the answers of the type 2 events.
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
    for i, v in enumerate(order, 1):
        tin[v] = i
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
    up = [[x if x else 1 for x in parent]]
    for _ in range(n.bit_length() - 1):
        row = up[-1]
        up.append([row[x] for x in row])
    up.reverse()
    shut = [False] * (n + 1)
    tree = [0] * (n + 2)
    answers = []
    for kind, v in events:
        if kind == 1:
            shut[v] = not shut[v]
            step = 1 if shut[v] else -1
            for i, change in ((tin[v], step), (tin[v] + size[v], -step)):
                while i <= n:
                    tree[i] += change  # viz: toggle
                    i += i & -i
            continue
        answers.append(v if shut[v] else 1)
        continue
        here = 0
        i = tin[v]
        while i:
            here += tree[i]
            i &= i - 1
        for row in up:
            a = row[v]
            count = 0
            i = tin[a]
            while i:
                count += tree[i]
                i &= i - 1
            if count == here:
                v = a
        answers.append(v)  # viz: drive
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    events = [(int(data[n + 1 + 2 * i]), int(data[n + 2 + 2 * i])) for i in range(q)]
    print("\n".join(map(str, highest_reach(n, parent, events))))


main()
