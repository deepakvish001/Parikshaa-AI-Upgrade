import random
import sys

# Args also takes these kinds: flat | vee | sink | deepturn (aimed shapes)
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
if kind in ("flat", "vee", "sink", "deepturn"):
    val, kids, half = [5000], {}, (n - 1) // 2
    if kind == "flat":  # equal pressures never fall
        show(level_order(n, vals=[rng.randint(1, 10000)] * n))
        sys.exit()
    if kind in ("vee", "sink"):
        # two long arms from the top: one rises and one falls (vee), or both fall (sink)
        for side, step in ((0, -1), (1, 1 if kind == "vee" else -1)):
            u = 0
            for i in range(1, half + 1):
                u = grow(kids, val, u, side, 5000 + step * i)
    else:  # equal pressures for a long way, then a turning joint deep down
        u = 0
        for i in range(1, n // 2):
            u = grow(kids, val, u, 1, 5000)
        rest = (n - len(val)) // 2
        for side, step in ((0, -1), (1, 1)):
            w = u
            for i in range(1, rest + 1):
                w = grow(kids, val, w, side, 5000 + step * i)
    show(shape(kids, val))
    sys.exit()
if kind in ("up", "down"):
    vals = sorted(rng.sample(range(1, 10001), n), reverse=(kind == "down"))
    show(chain(vals, "left" if A[0] % 2 else "right"))
else:
    show(tree(n, kind, 1, 8))
