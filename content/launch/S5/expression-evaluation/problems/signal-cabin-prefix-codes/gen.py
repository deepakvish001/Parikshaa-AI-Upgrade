# Args: seed t total [mode]. Prints t postfix lines with about `total` characters in all (each line at most 4999).
# Modes: random (default), leftdeep (ab+c+d+...), rightdeep (abcd...+++), single (about a quarter are one letter),
#        order (only - / ^, where the order of operands matters), same (all operands are the same letter).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
MAXLEN = 4999


def letter():
    return "a" if mode == "same" else chr(97 + rng.randrange(26))


def op():
    return rng.choice("-/^") if mode == "order" else rng.choice("+-*/^")


def expression(k):
    # k operands; the postfix is built from pieces, so it is never a recursive build.
    if mode == "leftdeep":
        parts = [letter()]
        for _ in range(k - 1):
            parts.append(letter() + op())
        return "".join(parts)
    if mode == "rightdeep":
        return "".join(letter() for _ in range(k)) + "".join(op() for _ in range(k - 1))
    # random shape: combine two neighbours of a pool of finished pieces
    pool = [letter() for _ in range(k)]
    pieces = [[p] for p in pool]
    while len(pieces) > 1:
        i = rng.randrange(len(pieces) - 1)
        a, b = pieces[i], pieces[i + 1]
        if len(a) < len(b):
            a.extend(b)
            a.append(op())
            pieces[i:i + 2] = [a]
        else:
            b.append(op())
            a.extend(b)
            pieces[i:i + 2] = [a]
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
    k = max(1, min(k, (MAXLEN + 1) // 2))
    budget -= 2 * k - 1
    lines.append(expression(k))
print("\n".join(lines))
