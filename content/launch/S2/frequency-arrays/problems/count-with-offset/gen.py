# Args: seed n lo hi [mode]. Prints one test with n readings in lo..hi (inside -1000..1000).
# Modes: random (default), ends (only lo, 0 and hi), all (every value lo..hi appears at least once).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "ends":
    pool = [lo, hi] + ([0] if lo <= 0 <= hi else [])
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "all":
    a = list(range(lo, hi + 1)) + [rng.randint(lo, hi) for _ in range(n - (hi - lo + 1))]
    rng.shuffle(a)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
