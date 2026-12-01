# Args: seed t total [mode]. Prints t lines of letters and + - * / with about `total` characters in all.
# Modes: random (default: about half valid postfix, half broken), valid (all valid), deep (letters first,
#        then operators: a tall stack), early (valid lines with one operator moved to the front: counts still
#        balance), leftover (one operator removed: two values left), short (lines of length 1 to 4).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
MAXLEN = 10**5


def letter():
    return chr(97 + rng.randrange(26))


def valid(k):
    # A random valid postfix line with k letters.
    if mode == "deep":
        return [letter() for _ in range(k)] + [rng.choice("+-*/") for _ in range(k - 1)]
    pieces = [[letter()] for _ in range(k)]
    while len(pieces) > 1:
        i = rng.randrange(len(pieces) - 1)
        a, b = pieces[i], pieces[i + 1]
        if len(a) >= len(b):
            a.extend(b)
            a.append(rng.choice("+-*/"))
            pieces[i:i + 2] = [a]
        else:
            b.append(rng.choice("+-*/"))
            pieces[i:i + 2] = [a + b]
    return pieces[0]


def broken(line):
    kind = rng.choice(["early", "leftover", "extra"]) if mode in ("random", "short") else mode
    ops = [i for i, c in enumerate(line) if c in "+-*/"]
    if kind == "early" and ops:
        i = rng.choice(ops)
        c = line.pop(i)
        line.insert(rng.randint(0, min(1, len(line))), c)
    elif kind == "leftover" and ops:
        line.pop(rng.choice(ops))
    else:
        line.insert(rng.randint(0, len(line)), letter())
    return line


budget = max(t, total - t)  # room for one inserted letter per line
lines = [str(t)]
for q in range(t):
    left = t - q
    if mode == "short":
        n = rng.randint(1, 4)
        line = [rng.choice("ab+-") for _ in range(n)]
        lines.append("".join(line))
        continue
    if left == 1:
        k = (budget + 1) // 2
    else:
        avg = max(1, budget // left // 2)
        k = rng.randint(1, 2 * avg) if avg > 1 else 1
        k = min(k, max(1, (budget - (left - 1)) // 2))
    k = max(1, min(k, (MAXLEN - 1) // 2))
    budget -= 2 * k - 1
    line = valid(k)
    if mode in ("early", "leftover") or (mode == "random" and rng.random() < 0.5):
        line = broken(line)
    lines.append("".join(line)[:MAXLEN])
print("\n".join(lines))
