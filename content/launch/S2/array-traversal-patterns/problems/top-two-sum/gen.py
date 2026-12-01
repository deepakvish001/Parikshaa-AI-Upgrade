# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every value equal), negative (every value below 0),
#        topdup (the biggest value appears at least twice), rising (values only go up),
#        falling (values only go down).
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
elif mode == "topdup":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    k = rng.randint(2, max(2, min(n, 4)))
    for p in rng.sample(range(n), k):
        a[p] = hi
elif mode == "rising":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "falling":
    a = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
