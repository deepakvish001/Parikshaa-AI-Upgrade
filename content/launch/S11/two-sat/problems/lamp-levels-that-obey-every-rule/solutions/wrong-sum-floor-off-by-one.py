import sys


def components(nodes, tail, head):
    # Component number of every node; a component is numbered after all the ones it reaches.
    start = [0] * (nodes + 1)
    for u in tail:
        start[u + 1] += 1
    for u in range(nodes):
        start[u + 1] += start[u]
    fill = start[:]
    to = [0] * len(head)
    for u, v in zip(tail, head):
        to[fill[u]] = v
        fill[u] += 1
    seen = [0] * nodes
    low = [0] * nodes
    comp = [-1] * nodes
    edge = start[:]
    held = []
    timer = parts = 0
    for root in range(nodes):
        if seen[root]:
            continue
        work = [root]
        while work:
            u = work[-1]
            if not seen[u]:
                timer += 1
                seen[u] = low[u] = timer
                held.append(u)
            if edge[u] < start[u + 1]:
                v = to[edge[u]]
                edge[u] += 1
                if not seen[v]:
                    work.append(v)
                elif comp[v] < 0 and seen[v] < low[u]:
                    low[u] = seen[v]
                continue
            work.pop()
            if work and low[u] < low[work[-1]]:
                low[work[-1]] = low[u]
            if low[u] == seen[u]:
                while True:
                    w = held.pop()
                    comp[w] = parts
                    if w == u:
                        break
                parts += 1
    return comp

def lamp_levels(n, K, rules):
    # rules holds (t, a, b, x, y) with lamps numbered from 1. Return the levels, or [] if there are none.
    yes, no = -1, -2
    tail = []
    head = []
    broken = False

    def at_least(i, v):
        if v <= 1:
            return yes
        if v > K:
            return no
        return 2 * (i * (K - 1) + v - 2)

    def neg(p):
        return -3 - p if p < 0 else p ^ 1

    def either(p, q):
        nonlocal broken
        if p == yes or q == yes:
            return
        if p == no and q == no:
            broken = True
            return
        if p == no:
            p = q
        if q == no:
            q = p
        tail.append(p ^ 1)
        head.append(q)
        tail.append(q ^ 1)
        head.append(p)

    for i in range(n):
        for v in range(2, K):
            either(neg(at_least(i, v + 1)), at_least(i, v))
    for rule in rules:
        t, a, b, x, y = rule
        a -= 1  # viz: rule
        b -= 1
        if t == 4:
            either(at_least(a, x), neg(at_least(b, y + 1)))
        else:
            for v in range(1, K + 1):
                if t == 1:
                    either(neg(at_least(a, v)), neg(at_least(b, x - v + 1)))
                elif t == 2:
                    either(at_least(a, v + 1), at_least(b, x - v - 1))
                else:
                    either(neg(at_least(a, v)), at_least(b, v - x))
    comp = components(2 * n * (K - 1), tail, head)
    if broken or any(comp[v] == comp[v + 1] for v in range(0, len(comp), 2)):
        return []
    levels = []
    for i in range(n):
        level = 1 + sum(comp[at_least(i, v)] < comp[at_least(i, v) + 1] for v in range(2, K + 1))
        levels.append(level)  # viz: read
    return levels


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, m = data[0], data[1], data[2]
    rules = [data[3 + 5 * i:8 + 5 * i] for i in range(m)]
    levels = lamp_levels(n, K, rules)
    print(" ".join(map(str, levels)) if levels else "NO")


main()
