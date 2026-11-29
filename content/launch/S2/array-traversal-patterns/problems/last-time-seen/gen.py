# Args: seed n q lo hi [mode]. Prints one test.
# Modes: random (default: about 70% of queries are values from the list),
#        missing (no query is in the list), present (every query is in the list).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
a = [rng.randint(lo, hi) for _ in range(n)]
seen = set(a)
qs = []
for _ in range(q):
    if mode == "present" or (mode == "random" and rng.random() < 0.7):
        qs.append(rng.choice(a))
    else:
        top = min(hi + 5, 10**9)
        x = rng.randint(lo, top)
        tries = 0
        while x in seen and tries < 200:
            x = rng.randint(lo, top)
            tries += 1
        qs.append(x)
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, qs)))
