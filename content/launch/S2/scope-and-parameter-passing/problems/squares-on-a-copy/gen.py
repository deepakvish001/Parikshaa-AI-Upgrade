# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), big (values close to lo or hi), tiny (only -1, 0 and 1).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
vals = []
for _ in range(n):
    if mode == "big":
        vals.append(rng.randint(max(lo, hi - 100), hi) if rng.random() < 0.5 else rng.randint(lo, min(hi, lo + 100)))
    elif mode == "tiny":
        vals.append(rng.choice([-1, 0, 1]))
    else:
        vals.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, vals)))
