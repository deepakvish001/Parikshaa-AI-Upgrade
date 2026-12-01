# Args: seed n lo hi [mode]. Prints one test: n fares in lo..hi, then the place p to delete.
# Modes: random (default: p in 1..n), front (p = 1), back (p = n), middle (p near n / 2),
#        same (every fare equal, p random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [rng.randint(lo, hi)] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
if mode == "front":
    p = 1
elif mode == "back":
    p = n
elif mode == "middle":
    p = (n + 1) // 2
else:
    p = rng.randint(1, n)
print(n)
print(" ".join(map(str, a)))
print(p)
