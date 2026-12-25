# Args: seed t nmax mode. Prints one test with t questions, each n in 1..nmax.
# Modes: mid (a total near the middle: many ways), high (a total a little below the largest
#        possible: the ways use the biggest tokens, and a search without an upper bound wanders),
#        low (a little above the smallest), none (a total that cannot be made: above the largest or
#        below the smallest), mix (any of these), edge (k = 1, k = n and other small cases),
#        top (the largest total or one less: only ways that use the biggest tokens).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mix"
rng = random.Random(seed)
print(t)
for _ in range(t):
    md = rng.choice(["mid", "high", "low", "none"]) if mode == "mix" else mode
    if md == "edge":
        n = rng.randint(1, nmax)
        k = rng.choice([1, n, max(1, n - 1), min(n, 2)])
    elif md == "top":
        n = rng.randint(max(1, nmax - 5), nmax)
        k = rng.randint(max(1, n // 3), max(1, (2 * n) // 3))
    elif md == "high":
        n = rng.randint(max(1, nmax - 5), nmax)
        k = rng.randint(max(1, n // 3), max(1, (2 * n) // 3))
    else:
        n = rng.randint(1, nmax)
        k = rng.randint(1, n)
    lo = k * (k + 1) // 2
    hi = k * n - k * (k - 1) // 2
    if md == "mid":
        s = (lo + hi) // 2 + rng.randint(-2, 2)
    elif md == "high":
        s = hi - rng.randint(0, min(12, hi - lo))
    elif md == "top":
        s = hi - rng.randint(0, min(1, hi - lo))
    elif md == "low":
        s = lo + rng.randint(0, min(12, hi - lo))
    elif md == "none":
        s = hi + rng.randint(1, 5) if rng.random() < 0.5 or lo <= 1 else max(1, lo - rng.randint(1, lo - 1))
    else:
        s = rng.randint(lo, hi)
    s = max(1, min(2000, max(s, 1)))
    m = rng.choice([1, 2, 5, 50, rng.randint(1, 50)])
    print(n, k, s, m)
