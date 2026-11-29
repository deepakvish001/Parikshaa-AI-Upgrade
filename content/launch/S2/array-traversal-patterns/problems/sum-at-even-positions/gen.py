# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every value equal), split (odd positions hold hi, even positions hold lo),
#        negative (every value below 0), bigeven (even positions near hi, odd positions random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "split":
    a = [hi if i % 2 == 0 else lo for i in range(n)]
elif mode == "negative":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "bigeven":
    a = [rng.randint(lo, hi) if i % 2 == 0 else hi - rng.randint(0, 9) for i in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
