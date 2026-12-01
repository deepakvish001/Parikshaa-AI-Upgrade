# Args: seed lo hi [mode]. Prints "m e" with both readings in lo..hi.
# Modes: range (default, any two values), edges (each reading is lo or hi), fall (evening colder
# than morning), same (both equal), far (one reading near lo and one near hi, in any order).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    m, e = rng.choice([lo, hi]), rng.choice([lo, hi])
elif mode == "same":
    m = rng.randint(lo, hi)
    e = m
elif mode == "far":
    a, b = rng.randint(lo, lo + 10), rng.randint(hi - 10, hi)
    m, e = (a, b) if rng.random() < 0.5 else (b, a)
else:
    m, e = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "fall" and e > m:
        m, e = e, m
print(m, e)
