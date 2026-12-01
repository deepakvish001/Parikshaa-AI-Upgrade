# Args: seed n lo hi [mode]. Prints one test: n and the n roll numbers, seat 1 first.
# Modes: random (default), same (every roll number equal), sorted (roll numbers grow along the row),
#        split (odd seats get numbers from the lower half of lo..hi, even seats from the upper half,
#        so picking the wrong seats always shows).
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
elif mode == "split":
    mid = (lo + hi) // 2
    a = [rng.randint(lo, mid) if i % 2 == 0 else rng.randint(mid + 1, hi) for i in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
