# Args: seed t lo hi [mode] [k]. Prints one test: t, then t words of length lo..hi over the first k letters (default 26).
# Modes: mix (default: about half palindromes, half near-palindromes), pal (all palindromes),
# near (palindromes with one letter changed, so the answer is NO), outer (the first and last letters match,
# but a pair further in does not), random (plain random words).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "mix"
k = int(args[5]) if len(args) > 5 else 26
rng = random.Random(seed)
abc = string.ascii_lowercase[:k]


def pal(n):
    half = [rng.choice(abc) for _ in range((n + 1) // 2)]
    return half + half[:n // 2][::-1]


def near(n):
    w = pal(n)
    if n >= 2:
        p = rng.randrange(n // 2)
        w[p] = rng.choice([c for c in abc if c != w[n - 1 - p]] or ["z"])
    return w


def outer(n):
    w = pal(n)
    if n >= 4:
        p = rng.randint(1, n // 2 - 1)
        w[p] = rng.choice([c for c in abc if c != w[n - 1 - p]] or ["z"])
    return w


words = []
for _ in range(t):
    n = rng.randint(lo, hi)
    m = mode if mode != "mix" else rng.choice(["pal", "near"])
    if m == "pal":
        w = pal(n)
    elif m == "near":
        w = near(n)
    elif m == "outer":
        w = outer(n)
    else:
        w = [rng.choice(abc) for _ in range(n)]
    words.append("".join(w))
print(t)
print("\n".join(words))
