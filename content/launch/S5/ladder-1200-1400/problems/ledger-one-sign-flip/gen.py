# Args: seed L maxv mode. Prints one line of about L characters (never more than 200000).
# Modes: random (brackets and both signs), flat (no brackets), deep (a long chain of the form
#        a-(b-(c-(...))) that nests very deeply), minus (mostly '-' signs, so the sign of a term
#        flips many times), allplus (only '+': the best change usually is to change nothing),
#        groups (many small brackets with a minus in front), bracket (one big number minus a long
#        bracket of additions: only the sign in front of the bracket gains the most).
import random
import sys

args = sys.stdin.readline().split()
seed, L, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
L = min(L, 200000)
p_open = {"random": 0.25, "flat": 0.0, "deep": 0.9, "minus": 0.3, "allplus": 0.2, "groups": 0.35, "bracket": 0.0}[mode]
p_close = {"random": 0.3, "flat": 0.0, "deep": 0.0, "minus": 0.3, "allplus": 0.3, "groups": 0.6, "bracket": 0.0}[mode]
p_minus = {"random": 0.5, "flat": 0.5, "deep": 0.8, "minus": 0.85, "allplus": 0.0, "groups": 0.6, "bracket": 0.0}[mode]


def number():
    if mode == "deep":
        return str(rng.randint(0, maxv))
    r = rng.random()
    if r < 0.05:
        return "0"
    return str(rng.randint(1, maxv))


if mode == "bracket":
    terms = []
    size = len(str(maxv)) + 3
    while True:
        t = str(rng.randint(maxv // 2, maxv))
        if size + len(t) + 1 > L:
            break
        terms.append(t)
        size += len(t) + 1
    print(str(maxv) + "-(" + "+".join(terms) + ")")
    sys.exit()

out = []
size = 0
depth = 0
while True:
    # a term
    while depth < 150000 and size + 2 * depth + 4 < L and rng.random() < p_open:
        out.append("(")
        size += 1
        depth += 1
    t = number()
    out.append(t)
    size += len(t)
    # after a term: maybe close brackets
    while depth > 0 and rng.random() < p_close:
        out.append(")")
        size += 1
        depth -= 1
    if size + depth + len(str(maxv)) + 2 >= L:
        break
    out.append("-" if rng.random() < p_minus else "+")
    size += 1
out.append(")" * depth)
print("".join(out))
