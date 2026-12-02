# Args: seed n maxv mode. Prints n, then n tractor positions.
# Size note: the statement allows n up to 2 * 10^5 and positions from -10^9 to 10^9, but
# 2 * 10^5 values of 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5
# use maxv = 99 (at most 4 bytes per value), the shuffled 1..n tests (perm, near) keep n at
# 1.2 * 10^5, and the tests with positions up to 10^9 in size keep n at most 6 * 10^4 (still
# enough for a total far above 2^31).
# Modes:
#   random - positions uniform in -maxv..maxv
#   pos    - positions in 1..maxv
#   perm   - a shuffled 1..n (the answer is 0)
#   near   - a shuffled 1..n, each moved by a small random amount
#   same   - every tractor at the same position maxv
#   rev    - positions maxv, maxv - 1, ... (sorted backwards: input order is the worst order)
#   far    - half near -maxv, half near +maxv
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "pos":
    x = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "perm":
    x = list(range(1, n + 1))
    rng.shuffle(x)
elif mode == "near":
    x = list(range(1, n + 1))
    rng.shuffle(x)
    x = [max(-maxv, min(maxv, v + rng.randint(-3, 3))) for v in x]
elif mode == "same":
    x = [maxv] * n
elif mode == "rev":
    x = [max(-maxv, maxv - i) for i in range(n)]
elif mode == "far":
    x = [rng.choice((-1, 1)) * (maxv - rng.randint(0, 5)) for _ in range(n)]
else:
    x = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, x)))
