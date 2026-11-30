# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every value equal), fewvalues (values from a small pool, so most repeat),
#        allonce (n different values), pairs (every value appears exactly twice, so the once-count is 0),
#        tophit (hi appears exactly once, every other value repeats).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "fewvalues":
    pool = [rng.randint(lo, hi) for _ in range(max(1, n // 20))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "allonce":
    a = rng.sample(range(lo, hi + 1), n)
elif mode == "pairs":
    half = rng.sample(range(lo, hi + 1), n // 2)
    a = half + half
    rng.shuffle(a)
elif mode == "tophit":
    pool = [rng.randint(lo, hi - 1) for _ in range(max(1, n // 4))]
    a = [rng.choice(pool) for _ in range(n - 1)] + [hi]
    rng.shuffle(a)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(len(a))
print(" ".join(map(str, a)))
