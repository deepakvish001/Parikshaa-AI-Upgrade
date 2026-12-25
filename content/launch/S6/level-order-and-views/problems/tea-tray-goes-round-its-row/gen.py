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
# Args: seed n kind. kind: random, complete, left, right, comb; wide (full rows, huge k from the
# bottom rows), rounds (k is a whole number of rounds, give or take one), near (bushy tree, k of 1 to 3)
if kind in ("wide", "rounds", "near"):
    a = level_order(n, "complete" if kind == "wide" else "random", vals=vals)
    print(len(a))
    print(*a)
    rows, at, row = [], 1, [a[0]]
    while row:
        rows.append(row)
        nxt = []
        for _ in range(2 * len(row)):
            if at < len(a) and a[at] != -1:
                nxt.append(a[at])
            at += 1
        row = nxt
    big = sorted(rows, key=len)[-3:]
    print(20000)
    for i in range(20000):
        r = rng.choice(big)
        if kind == "wide":
            k = 10**9 - rng.randrange(1000)
        elif kind == "rounds":
            k = len(r) * rng.randint(1, 10**9 // len(r) - 1) + rng.choice([-1, 0, 1])
        else:
            k = rng.randint(1, 3)
        print(rng.choice(r), k)
    sys.exit()
if kind in ("left", "right", "comb"):
    a = path(kind, vals)
else:
    a = level_order(n, kind, vals=vals)
print(len(a))
print(*a)
names = [v for v in a if v != -1]
q = rng.randint(1, 6) if n <= 12 else 20000
print(q)
for _ in range(q):
    k = rng.choice([rng.randint(0, 8), rng.randint(0, 10**9), 10**9])
    print(rng.choice(names), k)
