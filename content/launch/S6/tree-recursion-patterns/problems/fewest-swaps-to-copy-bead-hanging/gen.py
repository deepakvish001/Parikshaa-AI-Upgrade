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


def show(a):
    print(len(a))
    print(*a)

n, kind = A[1], A[2]
colours = A[3] if len(A) > 3 else rng.choice([1, 2, 3])
first = tree(n, kind, [rng.randint(1, colours) for _ in range(n)])
show(first)
nodes = [[first[0], None, None]]
at = 1
for node in nodes:
    for side in (1, 2):
        if at < len(first):
            if first[at] != -1:
                child = [first[at], None, None]
                node[side] = child
                nodes.append(child)
            at += 1
chance = rng.choice([20, 40, 60])
for node in nodes:
    if rng.randrange(100) < chance:
        node[1], node[2] = node[2], node[1]
if len(A) <= 3 and rng.random() < 0.2:
    rng.choice(nodes)[0] += 1
out, queue = [nodes[0][0]], [nodes[0]]
for node in queue:
    for side in (1, 2):
        child = node[side]
        out.append(child[0] if child else -1)
        if child:
            queue.append(child)
while out[-1] == -1:
    out.pop()
show(out)
