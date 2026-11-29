# Args: seed t nmax lo hi [mode]. Prints one test with t days; each day has 1..nmax vehicles
# (exactly nmax when t == 1). Speeds and limits are in lo..hi.
# Modes: random (default), equal (many speeds exactly at the limit), none (nobody above the limit),
#        all (everybody above the limit), busyfirst (day 1 has many alarms, later days few).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmax, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
lines = [str(t)]
for d in range(t):
    n = nmax if t == 1 else rng.randint(1, nmax)
    if mode == "none":
        limit = rng.randint(lo, hi)
        speeds = [rng.randint(lo, limit) for _ in range(n)]
    elif mode == "all":
        limit = rng.randint(lo, hi - 1)
        speeds = [rng.randint(limit + 1, hi) for _ in range(n)]
    elif mode == "equal":
        limit = rng.randint(lo, hi)
        speeds = [limit if rng.random() < 0.5 else rng.randint(lo, hi) for _ in range(n)]
    elif mode == "busyfirst":
        limit = lo if d == 0 else hi
        speeds = [rng.randint(lo, hi) for _ in range(n)]
    else:
        limit = rng.randint(lo, hi)
        speeds = [rng.randint(lo, hi) for _ in range(n)]
    lines.append(f"{n} {limit}")
    lines.append(" ".join(map(str, speeds)))
print("\n".join(lines))
