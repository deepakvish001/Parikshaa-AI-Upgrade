# Args: seed t lo hi [mode]. Prints one test: t pairs of words, each word of length lo..hi.
# Each pair is one of: equal, same length but different, differ only in case, one a prefix of the other,
# random. Modes: mix (default, all kinds), equal, samelen, case, prefix, random (only that kind).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "mix"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
LETTERS = LOWER + LOWER.upper()


def word(n):
    return "".join(rng.choice(LETTERS) for _ in range(n))


lines = [str(t)]
for _ in range(t):
    kind = mode if mode != "mix" else rng.choice(["equal", "equal", "samelen", "case", "prefix", "random"])
    n = rng.randint(lo, hi)
    a = word(n)
    if kind == "equal":
        b = a
    elif kind == "samelen":
        i = rng.randrange(n)
        b = a[:i] + rng.choice([c for c in LETTERS if c.lower() != a[i].lower()]) + a[i + 1:]
    elif kind == "case":
        i = rng.randrange(n)
        b = a[:i] + a[i].swapcase() + a[i + 1:]
    elif kind == "prefix":
        if n == hi:
            a = a[:-1] if n > 1 else a
        b = a + rng.choice(LETTERS) if len(a) < hi else a[:-1]
        if not b:
            b = a + "x"
    else:
        b = word(rng.randint(lo, hi))
    if rng.random() < 0.5:
        a, b = b, a
    lines.append(a + " " + b)
print("\n".join(lines))
