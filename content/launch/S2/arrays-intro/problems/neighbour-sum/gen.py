# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every house equally loud), sorted (loudness grows along the lane),
#        ends (only the first and the last house make noise, everyone else is 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "ends":
    a = [0] * n
    a[0] = rng.randint(max(lo, 1), hi)
    a[n - 1] = rng.randint(max(lo, 1), hi)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
