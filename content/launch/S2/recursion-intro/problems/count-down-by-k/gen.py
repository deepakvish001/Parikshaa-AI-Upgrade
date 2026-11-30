# Args: seed t kmax cmax [mode]. Prints one test.
# Each line: k in 1..kmax, and n chosen so that ceil(n / k), the count of readings, is in 1..cmax.
# Modes: random (default), divides (k divides n), notdivides (k does not divide n, k >= 2),
#        deep (exactly cmax readings).
# Keep t * cmax <= 50000 so the total count of readings stays within the limit.
import random
import sys

args = sys.stdin.readline().split()
seed, t, kmax, cmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LIMIT = 10**9
lines = [str(t)]
for _ in range(t):
    lo_k = 2 if mode == "notdivides" else 1
    k = rng.randint(lo_k, max(lo_k, kmax))
    c = cmax if mode == "deep" else rng.randint(1, cmax)
    c = min(c, LIMIT // k)
    if mode == "divides":
        n = c * k
    elif mode == "notdivides":
        n = rng.randint((c - 1) * k + 1, c * k - 1)
    else:
        n = rng.randint((c - 1) * k + 1, c * k)
    n = max(n, k)
    lines.append(f"{n} {k}")
print("\n".join(lines))
