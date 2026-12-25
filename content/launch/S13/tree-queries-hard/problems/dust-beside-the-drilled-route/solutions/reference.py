import sys


def dust_on_route(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x} or {2, u, v}.
    # Return the answers of the lines of kind 2, in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    under[0] = 0
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    top, first, free = list(range(n + 1)), [1] * (n + 1), [0] * (n + 1)
    for v in range(1, n + 1):
        if v > 1 and heavy[p[v]] == v:
            top[v], first[v] = top[p[v]], first[p[v]] + 1
        elif v > 1:
            first[v] = free[p[v]]
            free[p[v]] += under[v]
        free[v] = first[v] + 1 + under[heavy[v]]
    turns_at = [0] * (n + 2)    # x at both ends of a route, -x where it stops counting
    tops = [0] * (n + 2)    # x for the whole part below a cave, as differences

    def add(tree, i, x):
        while i <= n:
            tree[i] += x
            i += i & -i

    def prefix(tree, i):
        s = 0
        while i > 0:
            s += tree[i]
            i &= i - 1
        return s

    def whole_part(w, x):
        add(tops, first[w], x)
        add(tops, first[w] + under[w], -x)

    def from_mouth(w):
        # the dust in all caves from cave 1 down to w
        if w == 0:
            return 0
        drilled = prefix(turns_at, first[w] + under[w] - 1) - prefix(turns_at, first[w] - 1)
        return prefix(tops, first[w]) - drilled

    answers = []
    for op in ops:
        u, v = op[1], op[2]
        while top[u] != top[v]:
            if top[u] > top[v]:
                u = p[top[u]]
            else:
                v = p[top[v]]
        high = min(u, v)  # the highest cave of the route
        above = p[high]
        if op[0] == 1:
            x = op[3]
            add(turns_at, first[op[1]], x)
            add(turns_at, first[op[2]], x)
            add(turns_at, first[high], -x)
            whole_part(high, x)
            if above > 0:
                add(turns_at, first[above], -x)
                whole_part(above, x)
            changed = high  # viz: change
        else:
            answers.append(from_mouth(op[1]) + from_mouth(op[2]) - from_mouth(high) - from_mouth(above))  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 4, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, dust_on_route(n, p, ops))))


main()
