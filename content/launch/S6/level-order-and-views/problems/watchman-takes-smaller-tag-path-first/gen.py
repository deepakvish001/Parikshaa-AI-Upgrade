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


n, kind = A[1], A[2]
vals = rng.sample(range(1, 50001), n)
# Args: seed n kind. kind: random, complete, left, right, comb; rightsmall (full tree, the right
# child is always smaller), deepsmall (full tree, smaller tags lie lower), forks (a long line whose
# side paths all have larger tags and wait on the stack), zigzag (one path turning at every step)
if kind == "rightsmall":
    for i in range(1, n - 1, 2):
        vals[i], vals[i + 1] = max(vals[i], vals[i + 1]), min(vals[i], vals[i + 1])
    a = level_order(n, "complete", vals=vals)
elif kind == "deepsmall":
    vals.sort(reverse=True)
    lo = 0
    while lo < n:
        part = vals[lo:2 * lo + 1]
        rng.shuffle(part)
        vals[lo:2 * lo + 1] = part
        lo = 2 * lo + 1
    a = level_order(n, "complete", vals=vals)
elif kind == "forks":
    vals.sort()
    half = n // 2
    order = [vals[0]]
    for i in range(half):
        order.append(vals[1 + i])
        if 1 + half + i < n:
            order.append(vals[1 + half + i])
    a = path("comb", order)
elif kind == "zigzag":
    a = [vals[0]]
    for i, v in enumerate(vals[1:]):
        a += [v, -1] if i % 2 else [-1, v]
    while a[-1] == -1:
        a.pop()
elif kind in ("left", "right", "comb"):
    a = path(kind, vals)
else:
    a = level_order(n, kind, vals=vals)
print(len(a))
print(*a)
