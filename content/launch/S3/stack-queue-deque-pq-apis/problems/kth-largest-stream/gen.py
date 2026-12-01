# Args: seed n k maxv mode. Prints one test: "n k", then n scores in 1..maxv (maxv <= 10^6).
# k = 0 picks a random k in 1..n; k = -1 uses k = n // 2 (at least 1).
# Modes:
#   random - scores anywhere in 1..maxv
#   up     - scores mostly rising, so almost every new score enters the top k
#   down   - scores mostly falling, so new scores rarely enter the top k
#   dup    - only a few different scores, many repeats
#   wave   - rising and falling runs
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
elif k == -1:
    k = max(1, n // 2)
if mode == "dup":
    pool = [rng.randint(1, maxv) for _ in range(rng.randint(1, 5))]
    xs = [rng.choice(pool) for _ in range(n)]
elif mode in ("up", "down"):
    xs = sorted(rng.randint(1, maxv) for _ in range(n))
    if mode == "down":
        xs.reverse()
    for _ in range(n // 20):
        i, j = rng.randrange(n), rng.randrange(n)
        xs[i], xs[j] = xs[j], xs[i]
elif mode == "wave":
    xs, v, d = [], rng.randint(1, maxv), 1
    for _ in range(n):
        if rng.random() < 0.02:
            d = -d
        v = min(maxv, max(1, v + d * rng.randint(0, max(1, maxv // 500))))
        xs.append(v)
else:
    xs = [rng.randint(1, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, xs)))
