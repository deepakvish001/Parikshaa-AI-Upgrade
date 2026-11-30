# Args: seed t amin amax bmin bmax cmin cmax nlo nhi [mode]. Prints one test: t lines "a b c n".
# Modes: random (default: n uniform in nlo..nhi), log (n has a random number of digits, so every
#        size from 1 to nhi appears), powers (n = b^k - 1, b^k or b^k + 1, clipped to nlo..nhi).
# Add "-small" (for example log-small) to keep only trees with at most 3000 jobs, for the brute force.
import random
import sys

args = sys.stdin.readline().split()
seed, t, amin, amax, bmin, bmax, cmin, cmax = map(int, args[:8])
nlo, nhi = int(args[8]), int(args[9])
mode = args[10] if len(args) > 10 else "random"
small = mode.endswith("-small")
mode = mode.replace("-small", "")
rng = random.Random(seed)


def jobs(a, b, n):
    """How many jobs of size >= 1 the literal tree has."""
    total, level = 0, 1
    while n > 0:
        total += level
        level *= a
        n //= b
    return total


def pick_n(b):
    if mode == "random":
        return rng.randint(nlo, nhi)
    if mode == "powers":
        k = rng.randint(0, 60)
        n = b ** k + rng.choice([-1, 0, 1])
        return min(max(n, nlo), nhi)
    lo_len, hi_len = len(str(nlo)), len(str(nhi))
    d = rng.randint(lo_len, hi_len)
    n = rng.randint(10 ** (d - 1), 10 ** d - 1)
    return min(max(n, nlo), nhi)


lines = [str(t)]
for _ in range(t):
    while True:
        a = rng.randint(amin, amax)
        b = rng.randint(bmin, bmax)
        c = rng.randint(cmin, cmax)
        n = pick_n(b)
        if not small or jobs(a, b, n) <= 3000:
            break
    lines.append(f"{a} {b} {c} {n}")
print("\n".join(lines))
