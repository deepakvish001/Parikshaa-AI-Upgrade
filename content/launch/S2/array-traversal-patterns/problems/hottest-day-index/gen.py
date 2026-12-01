# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), allneg (every temperature below 0), tie (the highest temperature
#        appears on several days), same (every day equal).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "allneg":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "tie":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    for _ in range(min(n, rng.randint(2, 4))):
        a[rng.randrange(n)] = hi
elif mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
