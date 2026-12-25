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

def pick_pagdis(n, k, choices, clashes):
    # choices[i] = (u, v) of actor i + 1; clashes holds (c, d). Return the pagdi of every actor, or [].
    tail = []
    head = []

    def implies(p, q):
        tail.append(p)
        head.append(q)
        tail.append(q ^ 1)
        head.append(p ^ 1)

    last = [-1] * (k + 1)
    fresh = n
    first = {}
    for i in range(n):
        for side in (0, 1):
            take = 2 * i + side
            c = choices[i][side]
            seen = 2 * fresh
            fresh += 1
            implies(take, seen)
            first.setdefault(c, take)
            if last[c] >= 0:
                implies(last[c], seen)
                implies(last[c], take ^ 1)
            last[c] = seen  # viz: chain
    for c, d in clashes:
        if last[c] >= 0 and last[d] >= 0:
            implies(first[c], first[d] ^ 1)
    comp = components(2 * fresh, tail, head)
    if any(comp[2 * v] == comp[2 * v + 1] for v in range(fresh)):
        return []
    return [choices[i][0] if comp[2 * i] < comp[2 * i + 1] else choices[i][1] for i in range(n)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, r = data[0], data[1], data[2]
    choices = [data[3 + 2 * i:5 + 2 * i] for i in range(n)]
    clashes = [data[3 + 2 * n + 2 * i:5 + 2 * n + 2 * i] for i in range(r)]
    picked = pick_pagdis(n, k, choices, clashes)
    print(" ".join(map(str, picked)) if picked else "NO")


main()
