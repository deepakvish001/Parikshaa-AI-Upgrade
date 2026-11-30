# Args: seed n mode maxv. Prints one test.
# Modes: random (badges in 1..maxv), same (every badge is maxv), distinct (n different badges from 1..maxv,
# needs n <= maxv), few (badges from 1..maxv with maxv small, so each badge repeats a lot).
# Keep maxv small for large n so the input stays under 1 MiB.
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
maxv = int(args[3]) if len(args) > 3 else 10**6
rng = random.Random(seed)
if mode == "same":
    b = [maxv] * n
elif mode == "distinct":
    b = rng.sample(range(1, maxv + 1), n)
else:
    b = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, b)))
