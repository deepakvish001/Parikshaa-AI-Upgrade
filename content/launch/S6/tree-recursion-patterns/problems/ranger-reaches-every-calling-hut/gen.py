import random
import sys

# Args also takes these kinds: silent | onefar | tail | arms (aimed shapes)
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
if kind in ("silent", "onefar", "tail", "arms"):
    val, kids, u = [0], {}, 0
    if kind == "silent":  # nobody called
        show(level_order(n, vals=[0] * n))
        sys.exit()
    if kind == "onefar":  # a single call at the end of a very deep line
        for i in range(1, n):
            u = grow(kids, val, u, rng.randrange(2), 1 if i == n - 1 else 0)
    elif kind == "tail":  # one side has calls near the gate, the other is a long silent line
        for side, length, calls in ((0, n // 4, True), (1, n - 1 - n // 4, False)):
            w = 0
            for i in range(length):
                w = grow(kids, val, w, side, 1 if calls and i == length - 1 else 0)
    else:  # two long sides, each with a call only at the end
        for side, length in ((0, n // 2), (1, n - 1 - n // 2)):
            w = 0
            for i in range(length):
                w = grow(kids, val, w, side, 1 if i == length - 1 else 0)
    show(shape(kids, val))
    sys.exit()
chance = A[3] if len(A) > 3 else rng.choice([10, 30, 60, 90])
show(tree(n, kind, [1 if rng.randrange(100) < chance else 0 for _ in range(n)]))
