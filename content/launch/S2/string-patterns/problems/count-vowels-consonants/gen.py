# Args: seed t minlen maxlen [mode]. Prints one test: t words of English letters.
# Modes: random (mixed case, default), lower, upper, novowel (no a e i o u, many y),
#        allvowel (only vowels, mixed case), ymany (lots of y and Y), capfirst (capital vowel first).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"
cons = "bcdfghjklmnpqrstvwxyz"
lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    if mode == "novowel":
        w = "".join(rng.choice(cons + "yyyy") for _ in range(n))
    elif mode == "allvowel":
        w = "".join(rng.choice("aeiou") for _ in range(n))
    elif mode == "ymany":
        w = "".join(rng.choice(letters + "yyyyyy") for _ in range(n))
    else:
        w = "".join(rng.choice(letters) for _ in range(n))
    if mode == "upper":
        w = w.upper()
    elif mode in ("random", "novowel", "allvowel", "ymany"):
        w = "".join(ch.upper() if rng.random() < 0.4 else ch for ch in w)
    elif mode == "capfirst":
        w = rng.choice("AEIOU") + w[1:]
    lines.append(w)
print("\n".join(lines))
