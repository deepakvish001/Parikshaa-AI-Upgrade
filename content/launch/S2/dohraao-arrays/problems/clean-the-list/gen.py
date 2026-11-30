# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), zeros (many real zeros among the negatives), allneg (every reading below 0),
#        nonneg (no reading below 0), tailneg (the negatives all come at the end).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "zeros":
    a = []
    for _ in range(n):
        p = rng.random()
        if p < 0.4:
            a.append(0)
        elif p < 0.7:
            a.append(rng.randint(lo, -1))
        else:
            a.append(rng.randint(1, hi))
elif mode == "allneg":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "nonneg":
    a = [rng.randint(max(lo, 0), hi) for _ in range(n)]
elif mode == "tailneg":
    k = rng.randint(1, n)
    a = [rng.randint(0, hi) for _ in range(n - k)] + [rng.randint(lo, -1) for _ in range(k)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
