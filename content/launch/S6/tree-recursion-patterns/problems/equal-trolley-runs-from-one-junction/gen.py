import random
import sys

# Args: seed n mode; mode: random, complete, left, right, deepfork (best junction far down), lopsided (the longest walk is not the best), combs (short stubs all along two long arms), tallarm (the best junction is off the tallest path)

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

if A[2] in ("deepfork", "lopsided", "combs", "tallarm"):
    n, mode = A[1], A[2]
    val = lambda: rng.randint(1, 10000)

    def arm(length, side):
        return line([val() for _ in range(length)], side)

    def comb(length, side):
        node = None
        for _ in range(length):
            next_node = [val(), None, None]
            next_node[side] = node
            next_node[3 - side] = [val(), None, None]
            node = next_node
        return node

    if mode == "deepfork":
        a = rng.randint(2500, 3500)
        fork = [val(), arm(a, 1), arm(a + rng.randint(1, 50), 2)]
        root = line([val() for _ in range(2000)], 1, fork)
    elif mode == "lopsided":
        fork = [val(), arm(2000, 1), arm(2001, 2)]
        root = [val(), arm(5000, 1), line([val() for _ in range(3)], 2, fork)]
    elif mode == "combs":
        root = [val(), comb(2400, 1), comb(2450, 2)]
    else:
        fork = [val(), arm(1500, 1), arm(1500, 2)]
        root = [val(), arm(6000, 1), fork]
    show(emit(root))
    sys.exit()

n, kind = A[1], A[2]
show(tree(n, kind, 1, 10000))
