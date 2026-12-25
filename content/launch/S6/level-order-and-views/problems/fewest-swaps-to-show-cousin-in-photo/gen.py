# Args: seed n kind. kind: random, left, right, complete, comb, or one of these hard shapes:
#   reach  : two arms of the same length, x ends the left one (the other just reaches the row)
#   short  : the other arm stops one row above x (no swap)
#   turn   : the other branch goes right once and then only left, down to the row of x
#   full   : a full tree, x is the leftmost of the last row (a swap at every level)
import random
import sys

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


def path(kind, vals):
    out = [vals[0]]
    if kind == "comb":
        # a long left line, each node with one short right branch
        i = 1
        while i < len(vals):
            out += [vals[i], vals[i + 1] if i + 1 < len(vals) else -1]
            if i > 1:
                out += [-1, -1]
            i += 2
    else:
        for v in vals[1:]:
            out += [v, -1] if kind == "left" else [-1, v]
    while out[-1] == -1:
        out.pop()
    return out


def emit(val, kids):
    # level order of the tree given as values and {(parent, side): child}
    out, queue = [], [0]
    for u in queue:
        out.append(-1 if u is None else val[u])
        if u is not None:
            queue += [kids.get((u, 0)), kids.get((u, 1))]
    while out[-1] == -1:
        out.pop()
    return out


def chain(val, kids, at, moves, value=1):
    # hang a path under node `at`, one node per letter L or R; returns the new nodes
    made = []
    for m in moves:
        val.append(value)
        kids[(at, "LR".index(m))] = len(val) - 1
        at = len(val) - 1
        made.append(at)
    return made


def special(n, kind):
    val, kids = [1], {}
    h = (n - 1) // 2
    if kind == "full":
        size = 1
        while 2 * size + 1 <= n:
            size = 2 * size + 1
        kids = {((i - 1) // 2, (i - 1) % 2): i for i in range(1, size)}
        val, target = [1] * size, size // 2
    else:
        target = chain(val, kids, 0, "L" * h)[-1]
        chain(val, kids, 0, {"reach": "R" * h, "short": "R" * (h - 1), "turn": "R" + "L" * (h - 1)}[kind])
    val = rng.sample(range(1, 50001), len(val))
    return emit(val, kids), val[target]


n, kind = A[1], A[2]
if kind in ["reach", "short", "turn", "full"]:
    a, x = special(n, kind)
    print(len(a))
    print(*a)
    print(x)
    sys.exit()
vals = rng.sample(range(1, 50001), n)
if kind in ("left", "right", "comb"):
    a = path(kind, vals)
else:
    a = level_order(n, kind, vals=vals)
print(len(a))
print(*a)
names = [v for v in a if v != -1]
print(names[-1] if A[0] % 2 else rng.choice(names))
