import random
import sys

# Args: seed n mode; mode: random, complete, left, right, zig, mirrored (the big twin is flipped at every fork and at another depth), almost (same size and height, different shape), arms (two long winding branches that are alike)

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

if A[2] in ("mirrored", "almost", "arms"):
    n, mode = A[1], A[2]
    val = lambda: rng.randint(1, 10000)

    def flip(node):
        return None if node is None else [val(), flip(node[2]), flip(node[1])]

    if mode == "mirrored":
        big = grow(4900, val)
        root = [val(), line([val() for _ in range(3)], 1, big), line([val() for _ in range(40)], 2, flip(big))]
    elif mode == "almost":
        length = 3000

        def forked(at):
            # a line of length forks with one extra leaf hanging at place at
            node = None
            for i in range(length):
                node = [val(), node, [val(), None, None] if i == at else None]
            return node

        twin = grow(60, val)
        root = [val(), [val(), forked(1000), forked(2000)], [val(), twin, flip(twin)]]
    else:
        sides = [rng.choice([1, 2]) for _ in range(4998)]

        def arm(turned):
            node = [val(), None, None]
            for s in sides:
                above = [val(), None, None]
                above[3 - s if turned else s] = node
                node = above
            return node

        root = [val(), arm(False), arm(True)]
    show(emit(root))
    sys.exit()

n, kind = A[1], A[2]
show(tree(n, kind, [rng.randint(1, 10000) for _ in range(n)]))
