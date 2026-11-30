# Args: seed n mode. Prints one test: n, then n book ids (1..10^6).
# Modes:
#   small  - ids 1..5 (the brute checks these)
#   random - ids 1..10^6, so most ids come once
#   pool   - ids from a pool of 12 ids with very different weights: few big, different counts
#   stairs - id number t comes t times (t = 1, 2, 3, ...), so every count from 1 up appears once
#   skew   - 2 or 3 ids take most of the list, the rest come once
#   same   - every id the same
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10 ** 6

if mode == "small":
    a = [rng.randint(1, 5) for _ in range(n)]
elif mode == "random":
    a = [rng.randint(1, M) for _ in range(n)]
elif mode == "pool":
    ids = rng.sample(range(1, M + 1), 12)
    weights = [2 ** i for i in range(12)]
    a = rng.choices(ids, weights=weights, k=n)
elif mode == "stairs":
    ids = rng.sample(range(1, M + 1), 1000)
    a = []
    t = 1
    while len(a) + t <= n:
        a += [ids[t - 1]] * t
        t += 1
    a += [ids[t - 1]] * (n - len(a))
    rng.shuffle(a)
elif mode == "skew":
    big = rng.sample(range(1, M + 1), 3)
    a = []
    for _ in range(n):
        r = rng.random()
        a.append(big[0] if r < 0.5 else big[1] if r < 0.8 else rng.randint(1, M))
else:  # same
    a = [rng.randint(1, M)] * n
print(n)
print(" ".join(map(str, a)))
