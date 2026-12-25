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


# Args: seed n kind q. kind: random, complete, left, right, zigzag (a deep line that turns at every step),
# comb (a long spine with a dead end at every step), ends (only dead ends are asked about).
n, kind = A[1], A[2]
vals = rng.sample(range(1, 99999 + 1), n)
if kind in ("left", "right"):
    a = path(n, kind, vals)
elif kind == "zigzag":
    a = vals[:1]
    for i, v in enumerate(vals[1:]):
        a += [v, -1] if i % 2 else [-1, v]
    while a[-1] == -1:
        a.pop()
elif kind == "comb":
    a = vals[:1]
    for i in range(1, n - 1, 2):
        pair = [vals[i], vals[i + 1]]
        a += pair if i == 1 else [*pair, -1, -1]
    while a[-1] == -1:
        a.pop()
else:
    a = level_order(n, "random" if kind == "ends" else kind, vals=vals)
print(len(a))
print(*a)
q = A[3]
print(q)
ask = vals
if kind == "ends":
    has, queue, at = [False] * len(a), [0], 1
    for i in queue:
        for _ in range(2):
            if at < len(a) and a[at] != -1:
                has[i] = True
                queue.append(at)
            at += 1
    ask = [a[i] for i in queue if not has[i]]
print(*[rng.choice(ask) for _ in range(q)])
