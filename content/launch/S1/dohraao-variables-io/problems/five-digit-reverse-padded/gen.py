# Args: seed lo hi [mode]. Prints one 5-digit number n in lo..hi (10000 <= lo <= hi <= 99999).
# Modes: range (default), edges (n is lo or hi), zeros (n ends in 1 to 4 zeros, so the reverse starts with zeros).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    n = rng.choice([lo, hi])
elif mode == "zeros":
    step = 10 ** rng.randint(1, 4)
    first = (lo + step - 1) // step
    last = hi // step
    n = rng.randint(first, last) * step if first <= last else lo
else:
    n = rng.randint(lo, hi)
print(n)
