# Args: seed t total [mode]. Prints t expressions with about `total` characters in all (at most 199000).
# Modes: random (default), power (many ^, with tall left operands: catches ^ grouped left to right),
#        unary (many unary minus signs), deep (a right chain like a-(b-(c-(...))), very deep brackets),
#        chains (long chains of one level without brackets), flat (no brackets), pairs (many small groups).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIMIT = min(total, 199000)
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "NEG": 3, "^": 4}
LEAF = 9


def bin_op():
    if mode == "power":
        return rng.choice("^^^+-*")
    return rng.choice("+-*/^")


def build(k, shape):
    kind, left, right = [], [], []

    def add(kd, l=-1, r=-1):
        kind.append(kd); left.append(l); right.append(r)
        x = len(kind) - 1
        pu = 0.45 if mode == "unary" else 0.0 if shape == "right" else 0.08
        while rng.random() < pu:
            kind.append("NEG"); left.append(-1); right.append(x)
            x = len(kind) - 1
        return x

    pool = [add(chr(97 + rng.randrange(26))) for _ in range(k)]
    line_op = rng.choice("+-*/^")
    while len(pool) > 1:
        if shape == "right":
            i = len(pool) - 2
            o = rng.choice("+-") if mode == "deep" else line_op
        elif shape == "left":
            i = 0
            o = line_op
        else:
            i = rng.randrange(len(pool) - 1)
            o = bin_op()
        pool[i:i + 2] = [add(o, pool[i], pool[i + 1])]
    return kind, left, right, pool[0]


def lv(kind, x):
    return PREC.get(kind[x], LEAF)


def render(tree, extra):
    kind, left, right, root = tree
    n = len(kind)
    wrap = [0] * n
    for x in range(n):
        o = kind[x]
        if o == "NEG":
            if lv(kind, right[x]) < 3:
                wrap[right[x]] = 1
        elif o in PREC:
            p = PREC[o]
            pa, pb = lv(kind, left[x]), lv(kind, right[x])
            if pa < p or (pa == p and o == "^"):
                wrap[left[x]] = 1
            if pb < p or (pb == p and o != "^"):
                wrap[right[x]] = 1
    if extra:
        for x in range(n):
            if rng.random() < extra:
                wrap[x] += 1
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
        if o == "NEG":
            out.append("-")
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
    per = {"deep": 4.0, "unary": 4.5, "pairs": 6.0}.get(mode, 3.2)
    k = max(1, int(share / per))
    while True:
        if mode == "deep":
            tree = build(k, "right")
            s = render(tree, 0.0)
        elif mode == "chains":
            s = render(build(k, rng.choice(["right", "left"])), 0.0)
        elif mode == "flat":
            s = render(build(k, "random"), 0.0)
            if "(" in s and k > 1:
                k = max(1, k * 3 // 4)
                continue
        else:
            s = render(build(k, "random"), 0.3 if mode == "pairs" else 0.04)
        if len(s) <= share or k == 1:
            break
        k = max(1, k * 9 // 10)
    used += len(s)
    lines.append(s)
print("\n".join(lines))
