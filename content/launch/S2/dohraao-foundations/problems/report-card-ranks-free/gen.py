# Args: seed n [mode]. Prints one test: n marks from 0 to 100 on one line.
# Modes: random (default), ties (only 2..5 different marks), unique (all different, n <= 101),
#        high (most marks 90..100, so ranks stay small), same (one mark for everybody),
#        extremes (only 0 and 100), gaps (marks are multiples of 10 with some missing).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "ties":
    pool = rng.sample(range(101), rng.randint(2, 5))
    marks = [rng.choice(pool) for _ in range(n)]
elif mode == "unique":
    marks = rng.sample(range(101), n)
elif mode == "high":
    marks = [rng.randint(90, 100) if rng.random() < 0.95 else rng.randint(0, 100) for _ in range(n)]
elif mode == "same":
    v = rng.randint(0, 100)
    marks = [v] * n
elif mode == "extremes":
    marks = [rng.choice([0, 100]) for _ in range(n)]
elif mode == "gaps":
    pool = [v for v in range(0, 101, 10) if rng.random() < 0.6] or [50]
    marks = [rng.choice(pool) for _ in range(n)]
else:
    marks = [rng.randint(0, 100) for _ in range(n)]
print(n)
print(" ".join(map(str, marks)))
