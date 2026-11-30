# Args: seed n lo hi [mode]. Prints one test of n stamp numbers from lo..hi.
# Modes: random (default), same (every number equal), few (numbers from a pool of 5),
#        allvalues (every number lo..hi at least once, so no box is 0; needs n >= hi - lo + 1),
#        ties (two numbers share the smallest count, every other number appears more often; n >= 12).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "few":
    pool = [rng.randint(lo, hi) for _ in range(5)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "allvalues":
    a = list(range(lo, hi + 1)) + [rng.randint(lo, hi) for _ in range(n - (hi - lo + 1))]
    rng.shuffle(a)
elif mode == "ties":
    k = rng.randint(1, 2)
    x, y = rng.sample(range(lo, hi + 1), 2)
    rest = n - 2 * k
    others = [v for v in range(lo, hi + 1) if v != x and v != y]
    m = max(1, min(len(others), rest // (k + 3)))
    pool = rng.sample(others, m)
    a = [x] * k + [y] * k
    for v in pool:
        a += [v] * (k + 1)
    while len(a) < n:
        a.append(rng.choice(pool))
    rng.shuffle(a)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(len(a))
print(" ".join(map(str, a)))
