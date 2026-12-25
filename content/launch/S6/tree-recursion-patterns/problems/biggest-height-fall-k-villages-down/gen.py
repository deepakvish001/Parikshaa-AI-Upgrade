import random
import sys

# Args: seed n mode [k]; mode: random, complete, left, right, zig, far (best pair much more than k apart), uphill (heights only rise), sides (high and low on different branches), near (the huge drop is closer than k)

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

if A[2] in ("far", "uphill", "sides", "near"):
    n, mode, k = A[1], A[2], A[3]
    if mode == "far":
        vals = [rng.randint(4000, 6000) for _ in range(n)]
        vals[0], vals[-1] = 10000, 0
        root = line(vals, rng.choice([1, 2]))
    elif mode == "uphill":
        vals = sorted(rng.sample(range(10001), n))
        root = line(vals, rng.choice([1, 2]))
    elif mode == "sides":
        half = (n - 1) // 2
        high = line(sorted(rng.randint(8000, 10000) for _ in range(half)), 1)
        low = line(sorted(rng.randint(0, 2000) for _ in range(half)), 2)
        root = [5000, high, low]
    else:
        vals = [rng.randint(5000, 5100) for _ in range(n)]
        at = n // 2
        vals[at], vals[at + k - 1] = 10000, 0
        root = line(vals, rng.choice([1, 2]))
    show(emit(root))
    print(k)
    sys.exit()

n, kind = A[1], A[2]
vals = [rng.randint(0, 30 if n <= 20 else 10000) for _ in range(n)]
if kind in ("left", "right", "zig"):
    vals.sort(reverse=rng.random() < 0.5)
show(tree(n, kind, vals))
if len(A) > 3:
    print(A[3])
else:
    print(rng.randint(1, max(1, min(4, n))))
