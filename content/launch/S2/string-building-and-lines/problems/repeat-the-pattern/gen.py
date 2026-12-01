# Args: seed t budget wmax kmax [mode]. Prints one test: t lines "w k".
# w has 1..wmax small letters, k is 1..kmax, and the sum of k * (len(w) + 1) stays within budget.
# Modes: random (default), one (every k is 1), big (every k as large as the budget allows).
import random
import sys

args = sys.stdin.readline().split()
seed, t, budget, wmax, kmax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
share = budget // t
lines = [str(t)]
for _ in range(t):
    w = "".join(rng.choice(LOWER) for _ in range(rng.randint(1, wmax)))
    most = max(1, min(kmax, share // (len(w) + 1)))
    if mode == "one":
        k = 1
    elif mode == "big":
        k = most
    else:
        k = rng.randint(1, most)
    lines.append(f"{w} {k}")
print("\n".join(lines))
