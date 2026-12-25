# Args: seed n kind. kind: random, left, right, complete, comb, or one of these hard shapes:
#   swing  : a short left arm and a long right arm, so the left end moves to the other side
#   same   : rows of 2 to 6 people who all carry the same number
#   heavy  : wide rows where only the people in the middle carry large numbers
#   weave  : the two ends of the lower rows sit deep inside crossing zigzag branches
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


def rows(widths):
    # a tree with exactly these row widths, children hung at random places of the row above
    val, kids, prev = [1], {}, [0]
    for w in widths:
        slots = sorted(rng.sample([(u, s) for u in prev for s in (0, 1)], w))
        prev = []
        for slot in slots:
            val.append(1)
            kids[slot] = len(val) - 1
            prev.append(len(val) - 1)
    return val, kids


def special(n, kind):
    if kind in ("same", "heavy"):
        widths, left, prev = [], n - 1, 1
        while left:
            w = min(left, 2 * prev, rng.randint(2, 6) if kind == "same" else rng.randint(20, 60))
            widths.append(w)
            left, prev = left - w, w
        val, kids = rows(widths)
        if kind == "same":
            return emit([10000] * len(val), kids)
        row = [0]
        while row:
            for i, u in enumerate(row):
                val[u] = rng.randint(1, 9) if i in (0, len(row) - 1) else 10000
            row = [kids[(u, s)] for u in row for s in (0, 1) if (u, s) in kids]
        return emit(val, kids)
    val, kids = [1], {}
    h = (n - 1) // 3
    if kind == "swing":
        chain(val, kids, 0, "L" * h)
        chain(val, kids, 0, "R" * (n - 1 - h))
    else:
        chain(val, kids, 0, "L" + ("RL" * n)[:h])
        chain(val, kids, 0, "R" + ("LR" * n)[:n - 3 - h])
    val = [rng.randint(1, 10000) for _ in val]
    return emit(val, kids)


n, kind = A[1], A[2]
if kind in ["swing", "same", "heavy", "weave"]:
    a = special(n, kind)
    print(len(a))
    print(*a)
    sys.exit()
vals = [rng.randint(1, 10000 if n > 12 else 20) for _ in range(n)]
if kind in ("left", "right", "comb"):
    a = path(kind, vals)
else:
    a = level_order(n, kind, vals=vals)
print(len(a))
print(*a)
