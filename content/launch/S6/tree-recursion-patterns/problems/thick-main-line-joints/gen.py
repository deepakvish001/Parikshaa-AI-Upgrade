import random
import sys

# Args also takes these kinds: comb | perfect | brush | fork (aimed shapes)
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
if kind in ("comb", "perfect", "brush", "fork"):
    val, kids, u = [1], {}, 0
    if kind == "comb":  # a long line with a short pipe at every step: grade 2 all the way
        while len(val) + 2 <= n:
            grow(kids, val, u, 0, rng.randint(1, 10000))
            u = grow(kids, val, u, 1, rng.randint(1, 10000))
    elif kind == "perfect":  # full levels only: the highest grade, one joint on the main line
        show(level_order((1 << n.bit_length() - 1) - 1, "complete", 1, 10000))
        sys.exit()
    elif kind == "brush":  # a small full tree with a long line under each of its ends
        for u in range(31):
            grow(kids, val, u, 0, rng.randint(1, 10000))
            grow(kids, val, u, 1, rng.randint(1, 10000))
        ends = list(range(31, 63))
        for i in range(n - 63):
            ends[i % 32] = grow(kids, val, ends[i % 32], i % 32 % 2, rng.randint(1, 10000))
    else:  # a long line that forks only at the far end
        for i in range(1, n - 2):
            u = grow(kids, val, u, rng.randrange(2), rng.randint(1, 10000))
        grow(kids, val, u, 0, 1)
        grow(kids, val, u, 1, 2)
    show(shape(kids, val))
    sys.exit()
show(tree(n, kind, [rng.randint(1, 10000) for _ in range(n)]))
