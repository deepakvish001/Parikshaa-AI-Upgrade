# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), allpos (every reading above 0), lastmax (the last reading is the
#        only largest one), lastmin (the last reading is the only smallest one), same (all equal).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "allpos":
    a = [rng.randint(max(lo, 1), hi) for _ in range(n)]
elif mode == "lastmax":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    a[-1] = hi
elif mode == "lastmin":
    a = [rng.randint(lo + 1, hi) for _ in range(n)]
    a[-1] = lo
elif mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
