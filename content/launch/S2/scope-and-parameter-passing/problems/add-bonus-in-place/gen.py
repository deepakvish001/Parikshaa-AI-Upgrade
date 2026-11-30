# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), low (every mark below 40), near (marks from 33 to 42, around the cut),
#        none (every mark 40 or more, so nobody changes).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "low":
    a = [rng.randint(lo, min(hi, 39)) for _ in range(n)]
elif mode == "near":
    a = [rng.randint(max(lo, 33), min(hi, 42)) for _ in range(n)]
elif mode == "none":
    a = [rng.randint(max(lo, 40), hi) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
