import sys


def store_totals(n, parent, cap, events):
    # events are (1, v, L), (2, v, 0) or (3, v, 0). Return the totals of the type 2 events.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    order, stack = [], [1]
    while stack:
        v = stack.pop()
        order.append(v)
        stack.extend(reversed(kids[v]))
    tin = [0] * (n + 1)
    size = [1] * (n + 1)
    for i, v in enumerate(order, 1):
        tin[v] = i
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
    room = [i & -i for i in range(n + 1)]
    held = [0] * (n + 1)
    have = [0] * (n + 1)
    top = 1 << (n.bit_length() - 1)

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

    def next_open(pos):
        k = total(room, pos - 1) + 1
        at, step = 0, top
        while step:
            if at + step <= n and room[at + step] < k:
                at += step
                k -= room[at]
            step >>= 1
        return at + 1

    answers = []
    for kind, v, left in events:
        first, after = tin[v], tin[v] + size[v]
        if kind == 1:
            pos = first
            while left:
                pos = next_open(pos)
                if pos >= after:
                    break
                u = order[pos - 1]
                give = min(left, cap[u] - have[u])
                have[u] += give  # viz: fill
                left -= give
                add(held, pos, give)
                if have[u] == cap[u]:
                    add(room, pos, -1)
                    pos += 1
        elif kind == 2:
            answers.append(total(held, after - 1) - total(held, first - 1))  # viz: ask
        elif have[v]:
            if have[v] == cap[v]:
                add(room, first, 1)
            add(held, first, -have[v])
            have[v] = 0  # viz: empty
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    cap = [0] + [int(x) for x in data[n + 1 : 2 * n + 1]]
    at = 2 * n + 1
    events = []
    for _ in range(q):
        kind, v = int(data[at]), int(data[at + 1])
        at += 2
        amount = 0
        if kind == 1:
            amount = int(data[at])
            at += 1
        events.append((kind, v, amount))
    print("\n".join(map(str, store_totals(n, parent, cap, events))))


main()
