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


n, kind, mode = A[1], A[2], A[3]
if mode == "plain":
    show(tree(n, kind, 1, 3))
else:
    # grow two mirrored halves level by level
    half = (n - 1) // 2
    val, kids = {"": rng.randint(1, 3)}, []
    open_ = [("", s) for s in "L"]
    while half > 0 and open_:
        if kind == "left":
            i = len(open_) - 1
        else:
            i = rng.randrange(len(open_))
        p, s = open_.pop(i)
        c = p + s
        v = rng.randint(1, 3)
        val[c] = v
        val[c.translate(str.maketrans("LR", "RL"))] = v
        if kind == "left":
            open_ = [(c, "L")]
        else:
            open_ += [(c, "L"), (c, "R")]
        half -= 1
    if mode == "broken" and len(val) > 1:
        c = rng.choice([k for k in val if k])
        val[c] = val[c] % 3 + 1
    out, queue = [val[""]], [""]
    for p in queue:
        for s in "LR":
            if p + s in val:
                out.append(val[p + s])
                queue.append(p + s)
            else:
                out.append(-1)
    while out[-1] == -1:
        out.pop()
    show(out)
