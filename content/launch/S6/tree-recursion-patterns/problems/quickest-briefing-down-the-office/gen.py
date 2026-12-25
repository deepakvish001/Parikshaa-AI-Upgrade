import random
import sys

# Args also takes these kinds: comb | bait | extremes | zig2 (aimed shapes)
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


def shape(kids, val):
    # level order of the tree given as {(parent, side): child}, node 0 on top
    out, queue = [], [0]
    for u in queue:
        out.append(-1 if u is None else val[u])
        if u is not None:
            queue += [kids.get((u, 0)), kids.get((u, 1))]
    while out[-1] == -1:
        out.pop()
    return out


def grow(kids, val, parent, side, v):
    # hang a new node with value v below parent, return its number
    val.append(v)
    kids[(parent, side)] = len(val) - 1
    return len(val) - 1


def show(a):
    print(len(a))
    print(*a)

n, kind = A[1], A[2]
if kind in ("comb", "bait", "extremes", "zig2"):
    val, kids, u = [1], {}, 0
    if kind == "comb":  # at every level one junior has a long talk and no team
        side = rng.randrange(2)
        while len(val) + 2 <= n:
            grow(kids, val, u, side, rng.randint(5000, 10000))
            u = grow(kids, val, u, 1 - side, rng.randint(1, 9))
            side = rng.randrange(2)
    elif kind == "bait":
        # many small offices where the longer talk plus team must still go second
        queue = [0]
        for u in queue:
            if len(val) + 4 > n:
                break
            if len(queue) < 600:
                queue += [grow(kids, val, u, 0, 1), grow(kids, val, u, 1, 1)]
                continue
            a = grow(kids, val, u, 0, 10000)
            b = grow(kids, val, u, 1, 10)
            grow(kids, val, b, 0, 9000)
    elif kind == "extremes":  # talks are either one minute or the longest
        show(level_order(n, vals=[rng.choice([1, 10000]) for _ in range(n)]))
        sys.exit()
    else:  # one very deep line that changes side
        for i in range(1, n):
            u = grow(kids, val, u, rng.randrange(2), 10000)
    show(shape(kids, val))
    sys.exit()
show(tree(n, kind, [rng.randint(1, 9 if n <= 20 else 10000) for _ in range(n)]))
