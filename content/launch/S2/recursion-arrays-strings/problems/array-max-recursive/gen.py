# Args: seed n lo hi [mode]. Prints one test: n, then n readings on one line.
# Modes: random (default); same (every value is hi); few (values from only three different numbers, so the
# largest repeats); lastmax (the largest value appears at a random index and again at the very end).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [hi] * n
elif mode == "few":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "lastmax" and n >= 2:
        top = max(a)
        a[rng.randint(0, n - 2)] = top
        a[-1] = top
print(n)
print(" ".join(map(str, a)))
