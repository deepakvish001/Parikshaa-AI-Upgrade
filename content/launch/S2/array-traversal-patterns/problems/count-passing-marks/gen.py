# Args: seed t nlo nhi [mode]. Prints one test with t test cases, each with n in nlo..nhi
# (cut down if needed so that the sum of n stays at most 100000).
# Modes: random (default), atp (many marks exactly equal to the pass mark),
#        allpass (every mark >= p), nonepass (every mark < p).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
out = [str(t)]
budget = 100000
for c in range(t):
    # keep the sum of n within 100000: leave at least 1 mark for every later test case
    n = min(rng.randint(nlo, nhi), budget - (t - 1 - c))
    budget -= n
    if mode == "allpass":
        p = rng.randint(0, 60)
        a = [rng.randint(p, 100) for _ in range(n)]
    elif mode == "nonepass":
        p = rng.randint(1, 100)
        a = [rng.randint(0, p - 1) for _ in range(n)]
    elif mode == "atp":
        p = rng.randint(0, 100)
        a = [p if rng.random() < 0.5 else rng.randint(0, 100) for _ in range(n)]
    else:
        p = rng.randint(0, 100)
        a = [rng.randint(0, 100) for _ in range(n)]
    out.append(f"{n} {p}")
    out.append(" ".join(map(str, a)))
print("\n".join(out))
