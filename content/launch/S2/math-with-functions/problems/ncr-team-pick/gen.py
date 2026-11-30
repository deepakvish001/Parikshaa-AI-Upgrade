# Args: seed t lo hi [mode]. Prints one test: t lines "n r" with lo <= n <= hi and 0 <= r <= n.
# Modes: random (default), mid (r close to n / 2: the biggest answers), edge (r is 0, 1, n - 1 or n),
#        high (r > n / 2, so the code must switch to n - r).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    if mode == "mid":
        r = max(0, min(n, n // 2 + rng.randint(-2, 2)))
    elif mode == "edge":
        r = rng.choice([0, min(1, n), max(0, n - 1), n])
    elif mode == "high":
        r = rng.randint((n + 1) // 2, n)
    else:
        r = rng.randint(0, n)
    lines.append(f"{n} {r}")
print("\n".join(lines))
