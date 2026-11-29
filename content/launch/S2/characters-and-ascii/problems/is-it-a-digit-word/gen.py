# Args: seed t maxlen [mode]. Prints one test: t words, each 1..maxlen characters long.
# Modes: random (default: each word is digits, letters or mixed), digits, letters, upper (letters with capitals),
#        tricky (mixed words whose first and last characters are of the same kind, plus pure words).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, t, maxlen = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
DIG = string.digits
LET = string.ascii_letters
UP = string.ascii_uppercase


def word(pool, n):
    return "".join(rng.choice(pool) for _ in range(n))


def tricky():
    n = rng.randint(3, max(3, maxlen))
    kind = rng.random()
    if kind < 0.25:
        return word(DIG, n)
    if kind < 0.5:
        return word(LET, n)
    # mixed, but the first and last characters agree, so checking one end is not enough
    a, b = (DIG, LET) if rng.random() < 0.5 else (LET, DIG)
    w = [rng.choice(a) for _ in range(n)]
    w[rng.randint(1, n - 2)] = rng.choice(b)
    return "".join(w)


lines = [str(t)]
for _ in range(t):
    n = rng.randint(1, maxlen)
    if mode == "digits":
        w = word(DIG, n)
    elif mode == "letters":
        w = word(LET, n)
    elif mode == "upper":
        w = rng.choice(UP) + word(LET, n - 1)
    elif mode == "tricky":
        w = tricky()
    else:
        r = rng.random()
        w = word(DIG, n) if r < 0.3 else word(LET, n) if r < 0.6 else word(DIG + LET, n)
    lines.append(w)
print("\n".join(lines))
