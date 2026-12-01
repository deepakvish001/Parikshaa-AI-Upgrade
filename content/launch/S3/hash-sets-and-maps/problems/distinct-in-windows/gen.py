# Args: seed n k mode. Prints one test: n and k, then n flavour codes. k = 0 means a random k in 1..n.
# Modes:
#   small    - codes 1..5, so codes repeat a lot (the brute checks these)
#   random   - codes 1..10^9
#   few      - codes from a pool of 6 big codes
#   distinct - every code different
#   same     - every code the same
#   blocks   - runs of the same code, so whole runs leave the window together
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)

if mode == "small":
    codes = [rng.randint(1, 5) for _ in range(n)]
elif mode == "few":
    pool = [rng.randint(1, 10 ** 9) for _ in range(6)]
    codes = [rng.choice(pool) for _ in range(n)]
elif mode == "distinct":
    codes = rng.sample(range(1, 10 ** 9 + 1), n)
elif mode == "same":
    v = rng.randint(1, 10 ** 9)
    codes = [v] * n
elif mode == "blocks":
    codes = []
    while len(codes) < n:
        codes.extend([rng.randint(1, 10 ** 9)] * rng.randint(1, 8))
    codes = codes[:n]
else:
    codes = [rng.randint(1, 10 ** 9) for _ in range(n)]
print(n, k)
print(" ".join(map(str, codes)))
