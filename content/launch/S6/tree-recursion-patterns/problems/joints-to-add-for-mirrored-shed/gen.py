import random
import sys

# Args: seed n mode; mode: random, complete, left, right, samecount (both halves alike in size, not mirrored), mirrored (answer 0), trimmed (a mirror with a few far joints missing), outward (two long arms leaning the same way)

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
        out += [v, -1] if kind == "left" else [-1, v]
    while out[-1] == -1:
        out.pop()
    return out


def tree(n, kind, lo, hi):
    vals = [rng.randint(lo, hi) for _ in range(n)]
    if kind in ("up", "down"):
        vals.sort(reverse=(kind == "down"))
        return chain(vals, rng.choice(["left", "right"]))
    if kind in ("left", "right"):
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

if A[2] in ("samecount", "mirrored", "trimmed", "outward"):
    n, mode = A[1], A[2]
    val = lambda: rng.randint(1, 10000)
    half = (n - 1) // 2

    def copy(node, flip):
        if node is None:
            return None
        a, b = copy(node[1], flip), copy(node[2], flip)
        return [val(), b, a] if flip else [val(), a, b]

    if mode == "outward":
        root = [val(), line([val() for _ in range(half)], 1), line([val() for _ in range(half)], 1)]
    else:
        left = grow(half, val)
        root = [val(), left, copy(left, mode != "samecount")]
    if mode == "trimmed":
        for _ in range(30):
            node = root[2]
            while True:
                kids = [i for i in (1, 2) if node[i]]
                side = rng.choice(kids)
                if not (node[side][1] or node[side][2]):
                    node[side] = None
                    break
                node = node[side]
    show(emit(root))
    sys.exit()

n, kind = A[1], A[2]
show(tree(n, kind, 1, 10000))
