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


def path(n, kind, vals):
    # one long line of n nodes, as its level order
    out = [vals[0]]
    for v in vals[1:]:
        out += [v, -1] if kind == "left" else [-1, v]
    while out[-1] == -1:
        out.pop()
    return out


# Args: seed n kind. kind: random, complete, left, right, comb, exact (many gaps equal to, or one more
# than, the coins held), twins (two children with equal coins and very unequal branches).
n, kind = A[1], A[2]
vals = [rng.randint(1, 10000) for _ in range(n)]
if kind in ("left", "right"):
    a = path(n, kind, vals)
elif kind == "comb":
    a = vals[:1]
    for i in range(1, n - 1, 2):
        a += [vals[i], vals[i + 1]]
elif kind == "exact":
    total = [0] * (n + 1)
    total += [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        gap = abs(total[2 * i + 1] - total[2 * i + 2])
        if 1 <= gap <= 9999:
            vals[i] = gap if rng.random() < 0.7 else max(1, gap - 1)
        elif 2 * i + 1 < n:
            vals[i] = 10000
        else:
            vals[i] = rng.randint(1, 20)
        total[i] = vals[i] + total[2 * i + 1] + total[2 * i + 2]
    a = vals
elif kind == "twins":
    for i in range(1, n - 1, 2):
        vals[i + 1] = vals[i]
    a = vals
else:
    a = level_order(n, kind, vals=vals)
print(len(a))
print(*a)
