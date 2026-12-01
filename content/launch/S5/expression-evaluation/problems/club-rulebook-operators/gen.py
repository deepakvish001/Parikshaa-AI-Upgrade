# Args: seed t total [mode]. Prints an operator table and t infix lines with about `total` characters in all.
# Modes: random (default: random table, random trees), right (many levels group right to left, long chains of
#        one operator), standard (the usual + - * / ^ table), flat (no brackets at all, long lines: the slow
#        "strongest first" idea does O(n) work per operator), deep (right chains that need brackets, very deep),
#        single (one level only).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIMIT = min(total, 199000)
SYMBOLS = "+-*/^%&|<>~?@#$=:;"

# ---- the table ----
if mode == "standard":
    table = [("+", 1, "L"), ("-", 1, "L"), ("*", 2, "L"), ("/", 2, "L"), ("^", 3, "R")]
else:
    k = rng.randint(1, 4) if mode == "single" else rng.randint(2, 12)
    syms = rng.sample(SYMBOLS, k)
    levels = [1] if mode == "single" else sorted(rng.sample(range(1, 10), rng.randint(1, min(k, 9))))
    p_right = 0.7 if mode == "right" else 0.35
    dir_of = {lv: ("R" if rng.random() < p_right else "L") for lv in levels}
    table = []
    for i, c in enumerate(syms):
        lv = levels[i] if i < len(levels) else rng.choice(levels)
        table.append((c, lv, dir_of[lv]))
PREC = {c: p for c, p, a in table}
RIGHT = {c: a == "R" for c, p, a in table}
SYMS = [c for c, p, a in table]


def build(k, shape):
    kind, left, right = [], [], []
    for _ in range(k):
        kind.append(chr(97 + rng.randrange(26))); left.append(-1); right.append(-1)
    pool = list(range(k))
    line_op = rng.choice(SYMS)
    while len(pool) > 1:
        if shape == "rightchain":
            i = len(pool) - 2
        elif shape == "leftchain":
            i = 0
        else:
            i = rng.randrange(len(pool) - 1)
        o = line_op if shape in ("rightchain", "leftchain") else rng.choice(SYMS)
        kind.append(o); left.append(pool[i]); right.append(pool[i + 1])
        pool[i:i + 2] = [len(kind) - 1]
    return kind, left, right, pool[0]


def lvl(kind, x):
    return PREC.get(kind[x], 99)


def render(tree, extra):
    kind, left, right, root = tree
    n = len(kind)
    wrap = [0] * n
    for x in range(n):
        o = kind[x]
        if o in PREC:
            p = PREC[o]
            pa, pb = lvl(kind, left[x]), lvl(kind, right[x])
            if pa < p or (pa == p and RIGHT[o]):
                wrap[left[x]] = 1
            if pb < p or (pb == p and not RIGHT[o]):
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
        if kind[x] in PREC:
            todo.append(right[x])
            todo.append(kind[x])
            todo.append(left[x])
        else:
            out.append(kind[x])
    return "".join(out)


lines = []
used = 0
for q in range(t):
    share = max(1, (LIMIT - used) // (t - q))
    k = max(1, (share + 1) // 2 if mode == "flat" else share // 4 if mode == "deep" else share // 3)
    while True:
        if mode == "flat":
            s = "".join(chr(97 + rng.randrange(26)) + (rng.choice(SYMS) if j < k - 1 else "") for j in range(k))
        elif mode == "deep":
            # a right chain of a left-to-right operator (or a left chain of a right-to-left one) nests brackets
            lt = [c for c in SYMS if not RIGHT[c]]
            if lt:
                tree = build(k, "rightchain")
                o = rng.choice(lt)
                tree = ([o if x in PREC else x for x in tree[0]],) + tree[1:]
            else:
                tree = build(k, "leftchain")
            s = render(tree, 0.0)
        elif mode == "right":
            s = render(build(k, rng.choice(["rightchain", "leftchain", "random"])), 0.0)
        else:
            s = render(build(k, "random"), 0.05)
        if len(s) <= share or k == 1:
            break
        k = max(1, k * 9 // 10)
    used += len(s)
    lines.append(s)

print(len(table))
for c, p, a in table:
    print(c, p, a)
print(t)
print("\n".join(lines))
