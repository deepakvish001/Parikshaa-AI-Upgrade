import random
import sys

# Args also takes these kinds: zigline | straight | comb | exact (aimed shapes, k chosen by the mode)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def level_order(n, kind="random", lo=1, hi=100, vals=None):
    # a binary tree of n nodes as its level order, -1 for no child, no -1 at the end
    kids, slots, val = {}, [(0, 0), (0, 1)], (vals or [rng.randint(lo, hi) for _ in range(n)])
    for i in range(1, n):
        if kind == "left":
            j = next(k for k, s in enumerate(slots) if s == (i - 1, 0))
        elif kind == "right":
            j = next(k for k, s in enumerate(slots) if s == (i - 1, 1))
        elif kind == "complete":
            j = 0
        else:
            j = rng.randrange(len(slots))
        kids[slots.pop(j)] = i
        slots += [(i, 0), (i, 1)]
    out, queue = [], [0] if n else []
    for u in queue:
        out.append(-1 if u is None else val[u])
        if u is not None:
            queue += [kids.get((u, 0)), kids.get((u, 1))]
    while out and out[-1] == -1:
        out.pop()
    return out


def chain(vals, kind):
    # one long line of nodes, as its level order
    out = [vals[0]]
    for v in vals[1:]:
        side = kind if kind != "zig" else rng.choice(["left", "right"])
        out += [v, -1] if side == "left" else [-1, v]
    while out[-1] == -1:
        out.pop()
    return out


def tree(n, kind, vals):
    if kind in ("left", "right", "zig"):
        return chain(vals, kind)
    return level_order(n, kind, vals=vals)


def shape(kids, val):
    # level order of the tree given as {(parent, side): child}, node 0 on top
    out, queue = [], [0]
    for u in queue:
        out.append(-1 if u is None else val[u])
        if u is not None:
            queue += [kids.get((u, 0)), kids.get((u, 1))]
    while out[-1] == -1:
        out.pop()
    return out


def grow(kids, val, parent, side, v):
    # hang a new node with value v below parent, return its number
    val.append(v)
    kids[(parent, side)] = len(val) - 1
    return len(val) - 1


def show(a):
    print(len(a))
    print(*a)

n, kind = A[1], A[2]
if kind in ("zigline", "straight", "comb", "exact"):
    val, kids, u = [1], {}, 0
    if kind == "zigline":  # one line that turns at every stop, k is exactly the number of switches
        for i in range(1, n):
            u = grow(kids, val, u, i % 2, i)
        k = n - 2
    elif kind == "straight":  # one very deep line with no switch at all
        side = rng.randrange(2)
        for i in range(1, n):
            u = grow(kids, val, u, side, i)
        k = 0
    elif kind == "comb":  # a right line with a left stop at every step: one switch each, k = 0
        while len(val) + 2 <= n:
            grow(kids, val, u, 0, len(val))
            u = grow(kids, val, u, 1, len(val))
        k = 0
    else:  # random tree, k is exactly the switch count of many last stops
        a = level_order(n, vals=list(range(1, n + 1)))
        show(a)
        counts, nodes, i = [], [(0, 0)], 1
        for side, turns in nodes:
            leaf = True
            for way in (1, 2):
                if i < len(a) and a[i] != -1:
                    nodes.append((way, turns + (side not in (0, way))))
                    leaf = False
                i += 1
            if leaf:
                counts.append(turns)
        print(sorted(counts)[len(counts) // 2])
        sys.exit()
    show(shape(kids, val))
    print(k)
    sys.exit()
show(tree(n, kind, [rng.randint(1, 10000) for _ in range(n)]))
print(A[3] if len(A) > 3 else rng.randint(0, 2))
