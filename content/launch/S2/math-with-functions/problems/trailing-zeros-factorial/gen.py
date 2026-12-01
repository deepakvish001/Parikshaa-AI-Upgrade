# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default, uniform in [lo, hi]),
#        log (first pick how many digits, so small and huge n both appear),
#        pow5 (n = 5^k - 1, 5^k or 5^k + 1, where the answer jumps).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
powers = [5 ** k for k in range(1, 40) if lo <= 5 ** k <= hi]
lines = [str(t)]
for _ in range(t):
    if mode == "log":
        d = rng.randint(len(str(lo)), len(str(hi)))
        x = rng.randint(max(lo, 10 ** (d - 1)), min(hi, 10 ** d - 1))
    elif mode == "pow5" and powers:
        x = rng.choice(powers) + rng.choice([-1, 0, 1])
        x = max(lo, min(hi, x))
    else:
        x = rng.randint(lo, hi)
    lines.append(str(x))
print("\n".join(lines))
