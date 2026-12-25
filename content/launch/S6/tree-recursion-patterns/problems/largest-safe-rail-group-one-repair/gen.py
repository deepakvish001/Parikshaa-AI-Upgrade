import random
import sys

# Args: seed n mode w; mode: random, complete, left, right, join (one bad junction between two big groups), deep (the big group lies below a belt of bad junctions), exact (wear exactly w or w + 1), allbad (no safe junction)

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

def emit(root):
    # level order of a tree given as [value, left, right] lists
    out, queue = [], [root]
    for node in queue:
        out.append(-1 if node is None else node[0])
        if node is not None:
            queue += node[1:]
    while out[-1] == -1:
        out.pop()
    return out


def grow(size, val):
    # a random shape of size nodes, values from val()
    if size == 0:
        return None
    nodes = [[val(), None, None]]
    free = [(0, 1), (0, 2)]
    for i in range(1, size):
        p, side = free.pop(rng.randrange(len(free)))
        nodes.append([val(), None, None])
        nodes[p][side] = nodes[i]
        free += [(i, 1), (i, 2)]
    return nodes[0]


def line(vals, side, tail=None):
    # a line going left (1) or right (2), ending in tail
    for v in reversed(vals):
        node = [v, None, None]
        node[side] = tail
        tail = node
    return tail


def full(height, val):
    if height == 0:
        return None
    return [val(), full(height - 1, val), full(height - 1, val)]

if A[2] in ("join", "deep", "exact", "allbad"):
    n, mode, w = A[1], A[2], A[3]
    good = lambda: rng.randint(0, w)
    bad = lambda: rng.randint(w + 1, 100)
    if mode == "join":
        half = (n - 41) // 2
        mid = [bad(), grow(half, good), grow(half - 7, good)]
        root = line([good() for _ in range(40)], 1, mid)
    elif mode == "deep":
        root = line([bad() for _ in range(60)], 2, grow(n - 60, lambda: good() if rng.random() < 0.97 else bad()))
    elif mode == "exact":
        root = grow(n, lambda: w if rng.random() < 0.9 else w + 1)
    else:
        root = grow(n, bad)
    show(emit(root))
    print(w)
    sys.exit()

n, kind = A[1], A[2]
show(tree(n, kind, [rng.randint(0, 100) for _ in range(n)]))
print(A[3] if len(A) > 3 else rng.randint(20, 80))
