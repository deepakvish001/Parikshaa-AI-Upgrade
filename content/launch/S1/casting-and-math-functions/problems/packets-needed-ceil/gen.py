# Args: seed nlo nhi klo khi [mode]. Prints "n k" with n in nlo..nhi and k in klo..khi.
# Modes: range (default), exact (n is a multiple of k), oneover (n is a multiple of k plus 1),
# edges (n is nlo or nhi, k is klo or khi).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, klo, khi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    n = rng.choice([nlo, nhi])
    k = rng.choice([klo, khi])
else:
    k = rng.randint(klo, khi)
    n = rng.randint(nlo, nhi)
    if mode == "exact":
        lo, hi = (nlo + k - 1) // k, nhi // k
        if lo <= hi:
            n = k * rng.randint(lo, hi)
    elif mode == "oneover":
        lo, hi = max(nlo - 1, 0), nhi - 1
        lo, hi = (lo + k - 1) // k, hi // k
        if lo <= hi:
            n = k * rng.randint(lo, hi) + 1
print(n, k)
