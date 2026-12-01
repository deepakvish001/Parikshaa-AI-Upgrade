# Args: seed n m mode. Prints one test: "n m", then list a, then list b (an empty line for an empty list).
# Modes:
#   small      - values in -20..20, many repeats (for the brute force)
#   random     - values anywhere in -10^9..10^9
#   dup        - only 5 different values, so most comparisons are ties
#   apart      - every number of b is larger than every number of a
#   interleave - a and b take turns: the merge switches lists at every step
#   extreme    - values within 100 of -10^9 or of 10^9
import random
import sys

V = 10 ** 9
args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def values(count, low, high):
    return sorted(rng.randint(low, high) for _ in range(count))


if mode == "small":
    a, b = values(n, -20, 20), values(m, -20, 20)
elif mode == "dup":
    pool = sorted(rng.sample(range(-V, V + 1), 5))
    a, b = sorted(rng.choice(pool) for _ in range(n)), sorted(rng.choice(pool) for _ in range(m))
elif mode == "apart":
    a, b = values(n, -V, -1), values(m, 0, V)
elif mode == "interleave":
    both = sorted(rng.sample(range(-V, V + 1), n + m))
    a, b = [], []
    for k, x in enumerate(both):
        if (k % 2 == 0 and len(a) < n) or len(b) >= m:
            a.append(x)
        else:
            b.append(x)
elif mode == "extreme":
    pick = lambda: rng.randint(-V, -V + 100) if rng.random() < 0.5 else rng.randint(V - 100, V)
    a, b = sorted(pick() for _ in range(n)), sorted(pick() for _ in range(m))
else:
    a, b = values(n, -V, V), values(m, -V, V)
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
