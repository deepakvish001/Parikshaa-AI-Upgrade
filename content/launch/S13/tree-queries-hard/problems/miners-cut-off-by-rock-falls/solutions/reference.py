import sys
from bisect import bisect_left, bisect_right


def miners_together(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, u, v} or {3, v}.
    # Return the answers in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    under[0] = 0
    top, pos, stop = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    share = [0] * (n + 1)  # Fenwick tree: a cave and what its open side lines bring to it
    places = 0
    for h in range(1, n + 1):
        if top[h] == 0:
            v = h
            while v:
                places += 1
                top[v], pos[v] = h, places
                share[places] = under[v] - under[heavy[v]]
                v = heavy[v]
            stop[h] = places
    for i in range(1, n + 1):
        j = i + (i & -i)
        if j <= n:
            share[j] += share[i]
    given = under  # of a head: what its line brings to the cave above it
    # The tunnel above a cave has the place of the cave. cuts holds the places where blocked and open
    # tunnels change: blocked from cuts[0], open from cuts[1], blocked from cuts[2], and so on.
    cuts = [1, 2, n + 1]

    def piece(i, h):
        # the miners of the open piece of the chain of h that begins at place i
        k = bisect_right(cuts, i + 1)
        j = i if k & 1 else min(cuts[k] - 1, stop[h])
        s = 0
        while j:
            s += share[j]
            j &= j - 1
        i -= 1
        while i:
            s -= share[i]
            i &= i - 1
        return s

    def refresh(h):
        now = 0 if bisect_right(cuts, pos[h]) & 1 else piece(pos[h], h)
        change = now - given[h]
        if change:
            given[h] = now
            i = pos[p[h]]
            while i <= n:
                share[i] += change
                i += i & -i
        return change

    def paint(i, j, rock):
        # the tunnels at the places i..j become blocked (rock = 1) or open (rock = 0)
        a, b = bisect_left(cuts, i), bisect_right(cuts, j + 1)
        fresh = []
        if a & 1 != rock:
            fresh.append(i)
        if b & 1 != rock:
            fresh.append(j + 1)
        cuts[a:b] = fresh

    def route(u, v, rock):
        while top[u] != top[v]:
            if top[u] < top[v]:
                u, v = v, u
            h = top[u]
            paint(pos[h], pos[u], rock)
            refresh(h)
            u = p[h]
        i, j = min(pos[u], pos[v]), max(pos[u], pos[v])
        if i < j:
            paint(i + 1, j, rock)
        h = top[u]
        while h != 1 and refresh(h):
            h = top[p[h]]

    def reach(x):
        while True:
            h, k = top[x], bisect_right(cuts, pos[x])
            if k & 1:
                return piece(pos[x], h)
            i = cuts[k - 1] - 1  # the last blocked tunnel above x in this order
            if i >= pos[h]:
                return piece(i, h)
            x = p[h]

    answers = []
    for op in ops:
        if op[0] == 1:
            route(op[1], op[2], 1)  # viz: fall
        elif op[0] == 2:
            route(op[1], op[2], 0)  # viz: clear
        else:
            answers.append(reach(op[1]))  # viz: meet
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    ops = []
    for _ in range(q):
        size = 2 if data[at] == 3 else 3
        ops.append(data[at:at + size])
        at += size
    print("\n".join(map(str, miners_together(n, p, ops))))


main()
