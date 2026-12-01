# Args: seed n maxv mode. Prints one test: n, then the n daily results r[1..n].
# Every test fits easily: 4000 values of at most 11 bytes is 44 KB.
# Modes:
#   random - every result uniform in -maxv..maxv
#   neg    - every result in -maxv..-1 (no good stretch, the answer is 0)
#   pos    - every result in 1..maxv (every stretch is good: n(n+1)/2)
#   zero   - every result is 0 (every total is 0, the answer is 0)
#   tiny   - every result in -1..1: many stretches total exactly 0 (catches ">= 0")
#   mirror - pairs x, -x: many totals are exactly 0
#   max    - every result is maxv (with maxv = 10^9 the prefix sums pass 2^31)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "neg":
    r = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    r = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "zero":
    r = [0] * n
elif mode == "tiny":
    r = [rng.randint(-1, 1) for _ in range(n)]
elif mode == "mirror":
    r = []
    while len(r) < n:
        x = rng.randint(1, maxv)
        r.extend([x, -x] if rng.random() < 0.5 else [-x, x])
    r = r[:n]
elif mode == "max":
    r = [maxv] * n
else:
    r = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, r)))
