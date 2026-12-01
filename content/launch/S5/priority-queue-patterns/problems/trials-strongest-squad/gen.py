# Args: seed t n k maxr maxf [mode]. Prints one test file with t trials.
# n = 0 picks a random n in 1..8 per trial; k = 0 picks a random k in 1..n+2 per trial (k may exceed n).
# Runs are in 1..maxr and fitness in 1..maxf.
# Modes: random (default),
#        star (a few very fit players with huge runs and many weak, unfit ones: a small squad wins),
#        inverse (the fittest players score the fewest runs: the trade-off is sharp),
#        flat (fitness takes only 2 or 3 values: many ties in fitness),
#        big (runs and fitness near the top: the sum of runs passes 2^31 in a large squad).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxr, maxf = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    k = k0 if k0 > 0 else rng.randint(1, n + 2)
    ps = []
    if mode == "star":
        stars = max(1, n // 50) if n > 50 else 1
        for _ in range(stars):
            ps.append((rng.randint(maxr * 9 // 10, maxr), rng.randint(maxf * 9 // 10, maxf)))
        for _ in range(n - stars):
            ps.append((rng.randint(1, max(1, maxr // 20)), rng.randint(1, max(1, maxf // 20))))
    elif mode == "inverse":
        for _ in range(n):
            x = rng.random()
            ps.append((max(1, int(maxr * x)), max(1, int(maxf * (1 - x)) + rng.randint(0, 2))))
    elif mode == "flat":
        vals = [rng.randint(1, maxf) for _ in range(rng.randint(2, 3))]
        ps = [(rng.randint(1, maxr), rng.choice(vals)) for _ in range(n)]
    elif mode == "big":
        ps = [(rng.randint(maxr * 9 // 10, maxr), rng.randint(maxf * 9 // 10, maxf)) for _ in range(n)]
    else:
        ps = [(rng.randint(1, maxr), rng.randint(1, maxf)) for _ in range(n)]
    ps = [(min(max(r, 1), maxr), min(max(f, 1), maxf)) for r, f in ps]
    rng.shuffle(ps)
    lines.append(f"{n} {k}")
    for r, f in ps:
        lines.append(f"{r} {f}")
print("\n".join(lines))
