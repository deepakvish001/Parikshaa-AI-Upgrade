import random
import sys

# Args: seed n mode; mode: random, complete, left, right, zig, greedy (near equal values), layers (heavy layers of one depth), twins (heavy sibling pairs), bent (a zigzag line with heavy spots)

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

if A[2] in ("greedy", "layers", "twins", "bent"):
    n, mode = A[1], A[2]
    if mode == "greedy":
        root = grow(n, lambda: rng.randint(9000, 10000))
    elif mode == "layers":
        nodes = [[rng.randint(1, 50), None, None] for _ in range(n)]
        for i in range(1, n):
            nodes[(i - 1) // 2][2 - i % 2] = nodes[i]
        root = nodes[0]
        layer, depth = [root], 0
        while layer:
            if depth % 4 in (0, 2):
                for node in layer:
                    node[0] = rng.randint(3000, 10000)
            layer = [c for node in layer for c in node[1:] if c]
            depth += 1
    elif mode == "twins":
        root = grow(n, lambda: rng.randint(1, 100))
        stack = [root]
        while stack:
            node = stack.pop()
            kids = [c for c in node[1:] if c]
            if len(kids) == 2 and rng.random() < 0.7:
                for c in kids:
                    c[0] = rng.randint(8000, 10000)
            stack += kids
    else:
        root = None
        for i in range(n):
            node = [rng.randint(9000, 10000) if rng.random() < 0.4 else rng.randint(1, 100), None, None]
            node[rng.choice([1, 2])] = root
            root = node
    show(emit(root))
    sys.exit()

n, kind = A[1], A[2]
show(tree(n, kind, [rng.randint(1, 20 if n <= 20 else 10000) for _ in range(n)]))
