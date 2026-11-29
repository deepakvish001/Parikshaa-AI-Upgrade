# Args: seed t nmin nmax lo hi [mode]. Prints one test: t stations, each with n in nmin..nmax
# readings in lo..hi. Modes: random (default), flat (all readings of a station equal),
#        mixed (each station is all negative, all positive, a single reading, or random).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    a, b = lo, hi
    if mode == "mixed":
        kind = rng.choice(["negative", "positive", "single", "random"])
        if kind == "negative":
            a, b = lo, min(hi, -1)
        elif kind == "positive":
            a, b = max(lo, 1), hi
        elif kind == "single":
            n = 1
    if mode == "flat":
        v = rng.randint(a, b)
        temps = [v] * n
    else:
        temps = [rng.randint(a, b) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, temps)))
print("\n".join(lines))
