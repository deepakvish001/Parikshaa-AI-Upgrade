# Args: seed t total [mode]. Prints t postfix lines with about `total` characters in all.
# Modes: random (default), leftchain (ab-c*d+... : a left spine, few brackets), rightchain (abcd...op op op:
#        a right spine, many brackets), power (mostly ^, both spines mixed), flat (only + and -), single
#        (about a quarter of the lines are one letter), samelevel (one random level per line).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def letter():
    return chr(97 + rng.randrange(26))


def make_op():
    if mode == "power":
        return rng.choice("^^^^-*")
    if mode == "flat":
        return rng.choice("+-")
    return rng.choice("+-*/^")


def expression(k):
    global op
    if mode == "samelevel":
        level = rng.choice(["+-", "*/", "^"])
        op = lambda: rng.choice(level)
    else:
        op = make_op
    if mode == "leftchain":
        parts = [letter()]
        for _ in range(k - 1):
            parts.append(letter() + op())
        return "".join(parts)
    if mode == "rightchain":
        return "".join(letter() for _ in range(k)) + "".join(op() for _ in range(k - 1))
    pieces = [[letter()] for _ in range(k)]
    while len(pieces) > 1:
        i = rng.randrange(len(pieces) - 1)
        a, b = pieces[i], pieces[i + 1]
        if len(a) >= len(b):
            a.extend(b)
            a.append(op())
            pieces[i:i + 2] = [a]
        else:
            b.append(op())
            pieces[i:i + 2] = [a + b]
    return "".join(pieces[0])


budget = max(t, total)
lines = [str(t)]
for q in range(t):
    left = t - q
    if mode == "single" and rng.random() < 0.25:
        k = 1
    elif left == 1:
        k = (budget + 1) // 2
    else:
        avg = max(1, budget // left // 2)
        k = rng.randint(1, 2 * avg) if avg > 1 else 1
        k = min(k, max(1, (budget - (left - 1)) // 2))
    k = max(1, k)
    budget -= 2 * k - 1
    lines.append(expression(k))
print("\n".join(lines))
