# Args: seed t lo hi [mode]. Prints one test: t pairs of words (letters, any case), each of length lo..hi.
# Each pair is one of: equal, case (differ only in capital/small), prefix (one is the start of the other),
# samefirst (same first letter, differ later), random. Modes: mix (default, all kinds) or one kind only.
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
    kind = mode if mode != "mix" else rng.choice(["equal", "case", "prefix", "samefirst", "random", "random"])
    n = rng.randint(lo, hi)
    a = word(n)
    if kind == "equal":
        b = a
    elif kind == "case":
        i = rng.randrange(n)
        b = a[:i] + a[i].swapcase() + a[i + 1:]
    elif kind == "prefix" and hi < 2:
        b = a
    elif kind == "prefix":
        if n >= 2 and (n == hi or rng.random() < 0.5):
            b = a[:rng.randint(1, n - 1)]
        else:
            b = a + word(rng.randint(1, hi - n))
    elif kind == "samefirst":
        b = a[0] + word(rng.randint(max(lo, 2), hi) - 1) if hi >= 2 else a
    else:
        b = word(rng.randint(lo, hi))
    if rng.random() < 0.5:
        a, b = b, a
    lines.append(a + " " + b)
print("\n".join(lines))
