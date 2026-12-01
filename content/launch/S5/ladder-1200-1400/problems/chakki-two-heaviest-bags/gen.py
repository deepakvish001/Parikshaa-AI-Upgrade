# Args: seed n maxw [mode]. Prints one test: n bag weights in 1..maxw.
# Modes: random (default), few (only 3 distinct weights, so equal pairs are common),
#        twos (powers of two), spread (one very heavy bag and many light ones).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "few":
    vals = [rng.randint(1, m) for _ in range(3)]
    w = [rng.choice(vals) for _ in range(n)]
elif mode == "twos":
    top = max(0, m.bit_length() - 1)
    w = [1 << rng.randint(0, top) for _ in range(n)]
elif mode == "spread":
    w = [rng.randint(1, max(1, m // 1000)) for _ in range(n - 1)] + [m]
    rng.shuffle(w)
else:
    w = [rng.randint(1, m) for _ in range(n)]
print(n)
print(" ".join(map(str, w)))
