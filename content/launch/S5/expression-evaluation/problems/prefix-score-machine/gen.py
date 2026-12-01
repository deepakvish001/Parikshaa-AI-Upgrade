# Args: seed t total [mode]. Prints t prefix lines with about `total` tokens in all.
# Modes: random (default), big (large numbers, mostly *), minus (mostly -), leftdeep (all operators first),
#        rightdeep (operator, number, operator, number, ...), single (about a quarter of the lines are one number).
# Every value on the way stays within -10^18..10^18.
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIM = 10**18


def number():
    if mode == "big":
        return rng.randint(10**5, 10**6)
    r = rng.random()
    if r < 0.6:
        return rng.randint(0, 99)
    if r < 0.9:
        return rng.randint(100, 9999)
    return rng.randint(10000, 10**6)


def pick_op():
    if mode == "big":
        return rng.choice("***+-")
    if mode == "minus":
        return rng.choice("---+*")
    return rng.choice("+-*")


def apply(op, a, b):
    return a + b if op == "+" else a - b if op == "-" else a * b


def expression(k):
    # Leaves are nodes 0..k-1; each combine makes a new node with op, left, right.
    val = [number() for _ in range(k)]
    op, left, right = [None] * k, [-1] * k, [-1] * k
    pool = list(range(k))
    while len(pool) > 1:
        if mode == "leftdeep":
            i = 0
        elif mode == "rightdeep":
            i = len(pool) - 2
        else:
            i = rng.randrange(len(pool) - 1)
        a, b = pool[i], pool[i + 1]
        o = pick_op()
        v = apply(o, val[a], val[b])
        if abs(v) > LIM:
            o = "+" if abs(val[a] + val[b]) <= LIM else "-"
            v = apply(o, val[a], val[b])
        val.append(v)
        op.append(o)
        left.append(a)
        right.append(b)
        pool[i:i + 2] = [len(val) - 1]
    out, st = [], [pool[0]]
    while st:
        x = st.pop()
        if op[x] is None:
            out.append(str(val[x]))
        else:
            out.append(op[x])
            st.append(right[x])
            st.append(left[x])
    return " ".join(out)


budget = max(t, total)
lines = [str(t)]
for q in range(t):
    left_lines = t - q
    if mode == "single" and rng.random() < 0.25:
        k = 1
    elif left_lines == 1:
        k = max(1, (budget + 1) // 2)
    else:
        avg = max(1, budget // left_lines // 2)
        k = rng.randint(1, 2 * avg) if avg > 1 else 1
        k = min(k, max(1, (budget - (left_lines - 1)) // 2))
    budget -= 2 * k - 1
    lines.append(expression(k))
print("\n".join(lines))
