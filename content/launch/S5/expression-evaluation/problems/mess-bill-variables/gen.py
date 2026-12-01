# Args: seed m total [mode]. Prints m lines "name=expr" with about `total` characters in all (at most 190000).
# Modes: random (default), big (large numbers, values near 10^18), prefix (all names start with the same
#        letter: catches a table keyed by the first letter), reassign (names are assigned again, often from
#        themselves), deep (one line nested about 5 * 10^4 brackets deep), pairs (lines made of many small
#        bracket groups), plain (no brackets at all).
# Every value on the way stays within -10^18..10^18.
import random
import sys

args = sys.stdin.readline().split()
seed, m, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIM = 10**18
LIMIT = min(total, 190000)
PREC = {"+": 1, "-": 1, "*": 2}

table = {}
names = []


def new_name():
    while True:
        if mode == "prefix":
            nm = "t" + "".join(chr(97 + rng.randrange(26)) for _ in range(rng.randint(1, 4)))
        else:
            nm = "".join(chr(97 + rng.randrange(26)) for _ in range(rng.randint(1, 6)))
        if nm not in table:
            return nm


def number():
    if mode == "big":
        return rng.choice([rng.randint(10**8, 10**9), rng.randint(0, 99)])
    r = rng.random()
    if r < 0.6:
        return rng.randint(0, 99)
    if r < 0.9:
        return rng.randint(100, 99999)
    return rng.randint(10**5, 10**9)


def leaf():
    if names and rng.random() < 0.4:
        nm = rng.choice(names)
        return nm, table[nm]
    v = number()
    return str(v), v


def apply(o, a, b):
    return a + b if o == "+" else a - b if o == "-" else a * b


def build(k, shape):
    # Returns arrays of a random tree with k leaves; node values all within LIM.
    text, val, op, left, right = [], [], [], [], []
    for _ in range(k):
        t, v = leaf()
        text.append(t); val.append(v); op.append(None); left.append(-1); right.append(-1)
    pool = list(range(k))
    while len(pool) > 1:
        if shape == "right":
            i = len(pool) - 2
        else:
            i = rng.randrange(len(pool) - 1)
        a, b = pool[i], pool[i + 1]
        if shape == "right":
            o = rng.choice("+-")
        elif mode == "big":
            o = rng.choice("**+-")
        else:
            o = rng.choice("+-*")
        v = apply(o, val[a], val[b])
        if abs(v) > LIM:
            o = "+" if abs(val[a] + val[b]) <= LIM else "-"
            v = apply(o, val[a], val[b])
        text.append(o); val.append(v); op.append(o); left.append(a); right.append(b)
        pool[i:i + 2] = [len(val) - 1]
    return text, val, op, left, right, pool[0]


def render(tree, extra):
    text, val, op, left, right, root = tree
    n = len(text)
    wrap = [0] * n
    for x in range(n):
        if op[x] is not None:
            p = PREC[op[x]]
            pa = PREC.get(op[left[x]], 3) if op[left[x]] else 3
            pb = PREC.get(op[right[x]], 3) if op[right[x]] else 3
            if pa < p:
                wrap[left[x]] = 1
            if pb <= p:
                wrap[right[x]] = 1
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
        if op[x] is None:
            out.append(text[x])
        else:
            todo.append(right[x])
            todo.append(op[x])
            todo.append(left[x])
    return "".join(out), val[root]


def flat(k):
    # A line with no brackets: leaf op leaf op ... ; a * that would pass 10^18 becomes a +.
    parts, total_v, term = [], 0, None
    sign = 1
    for j in range(k):
        t, v = leaf()
        if j == 0:
            parts.append(t)
            term = v
            continue
        o = rng.choice("+-*")
        if o == "*" and abs(term * v) > LIM:
            o = "+"
        if o == "*":
            term = term * v
        else:
            if abs(total_v + sign * term) > LIM:
                o = "*" if abs(term * v) <= LIM else o
            if o != "*":
                total_v += sign * term
                sign = 1 if o == "+" else -1
                term = v
            else:
                term = term * v
        if abs(total_v + sign * term) > LIM:
            break
        parts.append(o)
        parts.append(t)
    body = "".join(parts)
    return body, None


def evaluate(body):
    import re as _re
    nums, ops = [], []

    def red():
        o = ops.pop()
        b, a = nums.pop(), nums.pop()
        nums.append(apply(o, a, b))

    for tok in _re.findall(r"[0-9]+|[a-z]+|[-+*]", body):
        if tok[0].isdigit():
            nums.append(int(tok))
        elif tok[0].isalpha():
            nums.append(table[tok])
        else:
            while ops and PREC[ops[-1]] >= PREC[tok]:
                red()
            ops.append(tok)
    while ops:
        red()
    return nums[-1]


lines = [str(m)]
used = 0
for q in range(m):
    left_lines = m - q
    share = max(8, (LIMIT - used) // left_lines)
    if mode == "deep" and q == m // 2:
        share = LIMIT - used - 12 * (left_lines - 1)
    if names and (mode == "reassign" and rng.random() < 0.7 or rng.random() < 0.1):
        target = rng.choice(names)
    else:
        target = new_name()
    deep_line = mode == "deep" and q == m // 2
    k = max(1, share // (6 if deep_line else 7 if mode == "pairs" else 6))
    while True:
        if deep_line:
            tree = build(k, "right")
            body, v = render(tree, 0.0)
        elif mode == "pairs":
            tree = build(k, "random")
            body, v = render(tree, 0.35)
        elif mode == "plain":
            body, v = flat(k)
        else:
            tree = build(k, "random")
            body, v = render(tree, 0.08)
        line = target + "=" + body
        if len(line) <= max(share, 12) or k == 1:
            break
        k = max(1, k * 3 // 4)
    used += len(line) + 1
    if v is None:
        v = evaluate(body)
    table[target] = v
    if target not in names:
        names.append(target)
    lines.append(line)
print("\n".join(lines))
