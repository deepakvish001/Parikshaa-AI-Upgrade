# Args: seed t hmin hmax [mode]. Every test has h in hmin..hmax and s * 2^h <= 10^18. Prints one test.
# Modes: random (default, s of random length), small (s from 1 to 10), max (s as big as allowed for that h),
#        bigs (s just below the biggest allowed value, so floating point cannot hold it exactly).
import random
import sys

LIMIT = 10**18
args = sys.stdin.readline().split()
seed, t, hmin, hmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    h = rng.randint(hmin, hmax)
    top = LIMIT // 2**h
    if mode == "small":
        s = rng.randint(1, min(10, top))
    elif mode == "max":
        s = top
    elif mode == "bigs":
        s = top - rng.randint(0, min(10**6, top - 1))
    else:
        length = rng.randint(1, len(str(top)))
        s = min(top, rng.randint(10 ** (length - 1), 10**length - 1))
    lines.append(f"{s} {h}")
print("\n".join(lines))
