# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every day equal), sorted (never colder, many equal days),
#        zigzag (cold, warm, cold, warm, ...), colddrop (day 1 is the warmest, the last day the coldest).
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
elif mode == "zigzag":
    a = [lo if i % 2 == 0 else hi for i in range(n)]
elif mode == "colddrop":
    a = [rng.randint(lo + 1, hi - 1) for _ in range(n)]
    a[0] = hi
    a[n - 1] = lo
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
