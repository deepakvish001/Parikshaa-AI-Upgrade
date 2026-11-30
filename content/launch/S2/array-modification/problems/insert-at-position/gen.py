# Args: seed n lo hi [mode]. Prints one test: n heights in lo..hi, then p and x.
# Modes: random (default: p in 1..n+1), front (p = 1), back (p = n + 1), middle (p near n / 2),
#        same (every height and x equal, p random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
    x = v
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    x = rng.randint(lo, hi)
if mode == "front":
    p = 1
elif mode == "back":
    p = n + 1
elif mode == "middle":
    p = n // 2 + 1
else:
    p = rng.randint(1, n + 1)
print(n)
print(" ".join(map(str, a)))
print(p, x)
