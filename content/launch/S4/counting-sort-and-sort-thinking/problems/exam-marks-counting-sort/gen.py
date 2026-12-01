# Args: seed n mode [v]. Prints one test: n, then the n marks (each 0..100).
# Size note: n = 2 * 10^5 marks of at most 3 digits plus a space is at most 800 KB, under the cap.
# Modes:
#   random   - every mark uniform in 0..100
#   same     - every mark is v (default 100)
#   ends     - only 0 and 100
#   sorted   - random marks, already in order
#   reversed - random marks, in decreasing order
#   few      - marks from a small set of 3 values
#   high     - marks from 90..100, so 100 appears very often
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
v = int(args[3]) if len(args) > 3 else 100
rng = random.Random(seed)

if mode == "same":
    a = [v] * n
elif mode == "ends":
    a = [rng.choice((0, 100)) for _ in range(n)]
elif mode == "sorted":
    a = sorted(rng.randint(0, 100) for _ in range(n))
elif mode == "reversed":
    a = sorted((rng.randint(0, 100) for _ in range(n)), reverse=True)
elif mode == "few":
    pool = rng.sample(range(101), 3)
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "high":
    a = [rng.randint(90, 100) for _ in range(n)]
else:
    a = [rng.randint(0, 100) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
