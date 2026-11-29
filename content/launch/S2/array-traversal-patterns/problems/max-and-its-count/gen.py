# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every value equal), negative (every value below 0),
#        growing (box 0 is below hi, the best grows several times, and hi appears several times),
#        fewvalues (values from a small set, so the best repeats a lot).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "negative":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "growing":
    a = sorted(rng.randint(lo, hi - 1) for _ in range(n))
    for i in range(n):
        if rng.random() < 0.3:
            a[i] = hi
    for i in range(n // 2):
        if rng.random() < 0.5:
            a[i] = rng.randint(lo, hi - 1)
    a[0] = rng.randint(lo, hi - 1)
elif mode == "fewvalues":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
