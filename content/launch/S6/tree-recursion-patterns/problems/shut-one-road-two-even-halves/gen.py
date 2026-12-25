import random
import sys

# Args also takes these kinds: ones | under | deepcut | zig (aimed shapes)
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
        out += [v, -1] if kind == "left" else [-1, v]
    while out[-1] == -1:
        out.pop()
    return out


def tree(n, kind, lo, hi):
    vals = [rng.randint(lo, hi) for _ in range(n)]
    if kind in ("up", "down"):
        vals.sort(reverse=(kind == "down"))
        return chain(vals, rng.choice(["left", "right"]))
    if kind in ("left", "right"):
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
if kind in ("ones", "under", "deepcut", "zig"):
    val, kids, u = [1], {}, 0
    if kind == "ones":  # a line of single people: an even split exists deep down
        for i in range(1, n):
            u = grow(kids, val, u, i % 2, 1)
    elif kind == "under":
        # the best group to cut off holds a little under half, a far bigger one holds over half
        val = [1]
        a = grow(kids, val, 0, 0, 1)
        b = grow(kids, val, a, 0, 10000)
        grow(kids, val, 0, 1, 1)
        w = b
        for i in range(n - len(val)):
            w = grow(kids, val, w, rng.randrange(2), 1)
        val[a] = 10000
        val[3 if len(val) > 3 else 0] = 10
    elif kind == "deepcut":  # almost everybody lives at the far end of a line
        for i in range(1, n):
            u = grow(kids, val, u, 0, 10000 if i > n - 40 else 1)
    else:
        for i in range(1, n):
            u = grow(kids, val, u, rng.randrange(2), rng.randint(1, 10000))
    show(shape(kids, val))
    sys.exit()
show(tree(n, kind, 1, 10000))
