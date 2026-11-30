# Args: seed amax Lmax [mode]. Prints "a L" with 2 <= a <= amax and 1 <= L <= Lmax
# (amax <= 10^9, Lmax <= 10^18).
# Modes: any (default); pow = L is exactly a power of a, or 1 less, or 1 more (if it fits);
#        big = a is close to amax, L is close to Lmax.
import random
import sys

args = sys.stdin.readline().split()
seed, amax, Lmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
if mode == "big":
    a = rng.randint(max(2, amax - 1000), amax)
    L = rng.randint(max(1, Lmax - 10**6), Lmax)
else:
    a = rng.randint(2, amax)
    L = rng.randint(1, Lmax)
    if mode == "pow":
        powers = []
        p = a
        while p <= Lmax:
            powers.append(p)
            p = p * a
        if powers:
            L = rng.choice(powers) + rng.choice([-1, 0, 0, 1])
            L = max(1, min(L, Lmax))
print(a, L)
