# Args: seed n hi [mode]. Prints one test. Roll numbers are 1..hi (hi <= 10^6).
# Modes: random (default), distinct (no repeat, answer -1), late (the only repeat is the last scan),
#        trap (the first value to repeat is the biggest of its prefix; a smaller value repeats later),
#        max (like random, but the first scan is hi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "distinct":
    a = rng.sample(range(1, hi + 1), n)
elif mode == "late":
    a = rng.sample(range(1, hi + 1), n - 1)
    a.append(a[rng.randrange(n - 1)])
elif mode == "trap":
    a = rng.sample(range(1, hi + 1), n)
    j = max(2, n // 3)
    a[j] = max(a[:j])
    a[n - 1] = min(a[:n - 1])
else:
    a = [rng.randint(1, hi) for _ in range(n)]
    if mode == "max":
        a[0] = hi
print(n)
print(" ".join(map(str, a)))
