# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every day sells the same), bigfirst (day 1 sells hi, the rest less),
#        zeros (most days sell 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "bigfirst":
    a = [rng.randint(lo, max(lo, hi // 10)) for _ in range(n)]
    a[0] = hi
elif mode == "zeros":
    a = [0 if rng.random() < 0.8 else rng.randint(lo, hi) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
