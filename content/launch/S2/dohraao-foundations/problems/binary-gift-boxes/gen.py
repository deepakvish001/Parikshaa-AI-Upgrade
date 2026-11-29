# Args: seed t lo hi [mode]. Prints one test: t box sizes n with lo <= n <= hi.
# Modes: random (default, uniform in lo..hi), spread (a random number of digits first,
#        so small and huge sizes both appear), pow (powers of two and their neighbours,
#        kept inside lo..hi), int-edge (sizes around 2^31 and 2^32).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def clamp(x):
    return max(lo, min(hi, x))


ns = []
for _ in range(t):
    if mode == "spread":
        digits = rng.randint(len(str(lo)), len(str(hi)))
        ns.append(clamp(rng.randint(10 ** (digits - 1), 10 ** digits - 1)))
    elif mode == "pow":
        k = rng.randint(0, 59)
        ns.append(clamp(2 ** k + rng.choice([-1, 0, 1])))
    elif mode == "int-edge":
        base = rng.choice([2 ** 31, 2 ** 32])
        ns.append(clamp(base + rng.randint(-3, 3)))
    else:
        ns.append(rng.randint(lo, hi))
print(t)
print("\n".join(map(str, ns)))
