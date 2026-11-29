# Args: seed t lo hi [mode]. Prints one test: t lines "a b", each word of length lo..hi.
# Modes: random (default: small letters, lengths often equal), equal (always the same length),
#        case (same length, capital and small letters mixed), prefix (same length, a long shared start),
#        same (often the very same word twice).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
BOTH = LOWER + LOWER.upper()


def word(n, pool):
    return "".join(rng.choice(pool) for _ in range(n))


lines = [str(t)]
for _ in range(t):
    pool = BOTH if mode == "case" else LOWER
    n = rng.randint(lo, hi)
    if mode == "random":
        m = n if rng.random() < 0.4 else rng.randint(lo, hi)
    else:
        m = n
    a = word(n, pool)
    if mode == "prefix" and n >= 2:
        k = rng.randint(1, n - 1)
        b = a[:k] + word(n - k, pool)
    elif mode == "same" and rng.random() < 0.5:
        b = a
    else:
        b = word(m, pool)
    if rng.random() < 0.5:
        a, b = b, a
    lines.append(a + " " + b)
print("\n".join(lines))
