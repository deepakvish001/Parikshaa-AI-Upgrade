# Args: seed n maxv [mode]. Prints one test: n daily counts in 0..maxv.
# Modes:
#   random    uniform in 0..maxv (default)
#   equal     only 3 different values: many equal maximums and minimums
#   mountain  rising to a peak in the middle, then falling: the peak owns about n^2 / 4 stretches
#   valley    falling to a low in the middle, then rising
#   asc       a rising row
#   zigzag    high, low, high, low, ... with small noise
#   flat      every value the same: the answer is 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "equal":
    vals = rng.sample(range(0, maxv + 1), min(3, maxv + 1))
    a = [rng.choice(vals) for _ in range(n)]
elif mode == "mountain":
    half = sorted(rng.randint(0, maxv - 1) for _ in range(n - 1))
    left = half[: (n - 1) // 2]
    right = sorted(half[(n - 1) // 2:], reverse=True)
    a = left + [maxv] + right
elif mode == "valley":
    half = sorted((rng.randint(1, maxv) for _ in range(n - 1)), reverse=True)
    left = half[: (n - 1) // 2]
    right = sorted(half[(n - 1) // 2:])
    a = left + [0] + right
elif mode == "asc":
    a = sorted(rng.randint(0, maxv) for _ in range(n))
elif mode == "zigzag":
    a = [maxv - rng.randint(0, 3) if i % 2 == 0 else rng.randint(0, 3) for i in range(n)]
elif mode == "flat":
    v = rng.randint(0, maxv)
    a = [v] * n
else:
    a = [rng.randint(0, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
