# Args: seed n lo hi pct [mode]. Prints one test: n, then n values in non-decreasing order, all in lo..hi.
# Modes: random (default: each value repeats the one before it with chance pct %),
#        distinct (no value repeats), same (every value is equal),
#        tailrun (random, then the last third of the boxes all hold the last value).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, pct = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "distinct":
    a = sorted(rng.sample(range(lo, hi + 1), n))
else:
    # Pick the distinct values first, then give each one a run length.
    a = []
    step = max(1, (hi - lo) // max(1, n))
    v = rng.randint(lo, lo + step)
    while len(a) < n:
        a.append(min(v, hi))
        if rng.randint(1, 100) > pct:
            v += rng.randint(1, 2 * step)
    if mode == "tailrun":
        cut = n - n // 3
        a = a[:cut] + [a[cut - 1]] * (n - cut)
print(n)
print(" ".join(map(str, a)))
