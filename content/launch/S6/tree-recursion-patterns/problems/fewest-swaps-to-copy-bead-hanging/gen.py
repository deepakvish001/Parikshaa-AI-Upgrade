import random
import sys

# Args: seed n mode [colours]; mode: random, complete, left, right, ties (both keep and swap work, one is cheaper), deepdiff (only far down beads tell the sides apart), cousins (same beads, two bottom beads exchanged), allswap (every bead with two or one strings is swapped)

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

if A[2] in ("ties", "deepdiff", "cousins", "allswap"):
    mode = A[2]

    def copy(node):
        return None if node is None else [node[0], copy(node[1]), copy(node[2])]

    def every(node):
        if node:
            yield node
            yield from every(node[1])
            yield from every(node[2])

    def turn(node, chance):
        for x in every(node):
            if rng.random() < chance:
                x[1], x[2] = x[2], x[1]

    one = lambda: 1
    if mode == "ties":
        # equal shapes and colours at the two sides, mirrored copies of one another
        half = grow(511, lambda: rng.randint(1, 2))
        mirrored = copy(half)
        turn(mirrored, 1.0)
        first = [1, half, mirrored]
        second = copy(first)
        second[1], second[2] = second[2], second[1]
        turn(second[1], 0.05)
    elif mode == "deepdiff":
        first = full(10, one)
        for x in every(first):
            if not x[1]:
                x[0] = rng.randint(1, 10000)
        second = copy(first)
        turn(second, 0.5)
    elif mode == "cousins":
        first = full(10, one)
        leaves = [x for x in every(first) if not x[1]]
        for i, x in enumerate(leaves):
            x[0] = i + 1
        second = copy(first)
        turn(second, 0.5)
        leaves = [x for x in every(second) if not x[1]]
        leaves[0][0], leaves[-1][0] = leaves[-1][0], leaves[0][0]
    else:
        first = full(9, lambda: rng.randint(1, 10000))
        for x in [x for x in every(first) if not x[1]]:
            x[rng.choice([1, 2])] = [rng.randint(1, 10000), None, None]
        second = copy(first)
        turn(second, 1.0)
    show(emit(first))
    show(emit(second))
    sys.exit()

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
