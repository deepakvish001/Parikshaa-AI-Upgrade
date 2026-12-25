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


# Args: seed n kind. kind: random, complete, left, right, same (everyone earns the same), knife and
# knifeline (full tree / one line where each salary is the boss average rounded down or up).
n, kind = A[1], A[2]
vals = [rng.randint(1, 10000) for _ in range(n)]
if kind in ("left", "right"):
    vals.sort()
if kind in ("left", "right"):
    a = path(n, kind, vals)
elif kind == "same":
    vals = [rng.randint(1, 10000)] * n
    a = level_order(n, "complete", vals=vals)
elif kind in ("knife", "knifeline"):
    total, people = [0] * n, [0] * n
    for i in range(1, n):
        boss = (i - 1) // 2 if kind == "knife" else i - 1
        total[i], people[i] = total[boss] + vals[boss], people[boss] + 1
        if rng.random() < 0.9:
            vals[i] = total[i] // people[i] if rng.random() < 0.5 else -(-total[i] // people[i])
    if kind == "knife":
        a = vals
    else:
        a = path(n, rng.choice(["left", "right"]), vals)
else:
    a = level_order(n, kind, vals=vals)
print(len(a))
print(*a)
