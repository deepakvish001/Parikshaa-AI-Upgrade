# Args: seed n kind. kind: random, left, right, complete, comb, or one of these hard shapes:
#   falling: a full tree where deeper joints carry larger numbers
#   ties   : a full tree where numbers fall along each row, so the last joint of a row wins
#   weave  : a line that returns to the same spots lower down (R L L), beside a short right arm
#   wide   : a short left arm and a very long right arm (spots up to about 2n)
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
    if kind in ("falling", "ties"):
        kids = {((i - 1) // 2, (i - 1) % 2): i for i in range(1, n)}
        if kind == "falling":
            val = [500 * (i + 1).bit_length() + rng.randint(0, 99) for i in range(n)]
        else:
            val = [10000 - (i + 1 - 2 ** ((i + 1).bit_length() - 1)) // 4 for i in range(n)]
        return emit(val, kids)
    if kind == "weave":
        chain(val, kids, 0, "L" + ("RLL" * n)[:n - n // 5 - 2])
        chain(val, kids, 0, "R" * (n // 5))
    else:
        chain(val, kids, 0, "L" * 100)
        chain(val, kids, 0, "R" * (n - 101))
    val = [rng.randint(1, 10000) for _ in val]
    return emit(val, kids)


n, kind = A[1], A[2]
if kind in ["falling", "ties", "weave", "wide"]:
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
