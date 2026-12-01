# Args: seed t total [mode]. Prints t boolean lines with about `total` characters in all (at most 199000).
# Modes: random (default), implies (mostly >, in chains both ways), mixed (& ^ | mixed, few brackets: catches
#        equal levels), nots (long runs of !), deep (one right chain like T&(F&(T&(...))) per line, about
#        5 * 10^4 levels for a single line), pairs (many small bracket groups), flat (no brackets at all).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIMIT = min(total, 199000)
PREC = {"!": 4, "&": 3, "^": 2, "|": 1, ">": 0}
LEAF = 5


def bin_op():
    if mode == "implies":
        return rng.choice(">>>&|")
    if mode == "mixed":
        return rng.choice("&^|")
    return rng.choice("&^|>")


def build(k):
    # Random tree with k leaves; '!' nodes are added on top of some nodes.
    kind, left, right = [], [], []

    def node(kd, l=-1, r=-1):
        kind.append(kd); left.append(l); right.append(r)
        x = len(kind) - 1
        p_not = 0.6 if mode == "nots" else 0.12
        while rng.random() < p_not:
            kind.append("!"); left.append(-1); right.append(x)
            x = len(kind) - 1
        return x

    pool = [node(rng.choice("TF")) for _ in range(k)]
    deep_op = rng.choice("&^|")
    while len(pool) > 1:
        if mode == "deep":
            i = len(pool) - 2
            o = deep_op
        elif mode == "implies" and rng.random() < 0.5:
            i = rng.choice([0, len(pool) - 2])
            o = ">"
        else:
            i = rng.randrange(len(pool) - 1)
            o = bin_op()
        x = node(o, pool[i], pool[i + 1]) if mode != "deep" else (kind.append(o), left.append(pool[i]), right.append(pool[i + 1]), len(kind) - 1)[3]
        pool[i:i + 2] = [x]
    return kind, left, right, pool[0]


def prec(kind, x):
    return PREC.get(kind[x], LEAF)


def render(tree, extra):
    kind, left, right, root = tree
    n = len(kind)
    wrap = [0] * n
    for x in range(n):
        o = kind[x]
        if o == "!":
            if prec(kind, right[x]) < 4:
                wrap[right[x]] = 1
        elif o in PREC:
            p = PREC[o]
            pa, pb = prec(kind, left[x]), prec(kind, right[x])
            if pa < p or (pa == p and o == ">"):
                wrap[left[x]] = 1
            if pb < p or (pb == p and o != ">"):
                wrap[right[x]] = 1
    if extra:
        for x in range(n):
            if rng.random() < extra:
                wrap[x] += rng.randint(1, 2)
    out, todo = [], [root]
    while todo:
        x = todo.pop()
        if isinstance(x, str):
            out.append(x)
            continue
        if wrap[x]:
            out.append("(" * wrap[x])
            todo.append(")" * wrap[x])
        o = kind[x]
        if o == "!":
            out.append("!")
            todo.append(right[x])
        elif o in PREC:
            todo.append(right[x])
            todo.append(o)
            todo.append(left[x])
        else:
            out.append(o)
    return "".join(out)


lines = [str(t)]
used = 0
for q in range(t):
    share = max(1, (LIMIT - used) // (t - q))
    per = {"deep": 4.2, "pairs": 6.5, "nots": 6.0}.get(mode, 4.0)
    k = max(1, int(share / per))
    while True:
        s = render(build(k), 0.3 if mode == "pairs" else 0.04 if mode in ("random", "implies") else 0.0)
        if mode == "flat" and "(" in s:
            k = max(1, k * 3 // 4)
            if k > 1:
                continue
            s = rng.choice("TF")
        if len(s) <= share or k == 1:
            break
        k = max(1, k * 9 // 10)
    used += len(s)
    lines.append(s)
print("\n".join(lines))
