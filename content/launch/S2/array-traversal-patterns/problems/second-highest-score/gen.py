# Args: seed t nlo nhi lo hi [mode]. Prints one test with t test cases; each has n in nlo..nhi
# (cut down if needed so that the sum of n stays at most 100000) and scores in lo..hi.
# Modes: random (default), allneg (every score below 0), same (every score equal, answer NONE),
#        maxrep (the top score appears on several boxes), maxfirst (the top score is in box 0,
#        so the second highest always comes after it).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
out = [str(t)]
budget = 100000
for c in range(t):
    n = min(rng.randint(nlo, nhi), budget - (t - 1 - c))
    budget -= n
    if mode == "allneg":
        a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
    elif mode == "same":
        v = rng.randint(lo, hi)
        a = [v] * n
    elif mode == "maxrep":
        a = [rng.randint(lo, hi - 1) for _ in range(n)]
        for _ in range(min(n, rng.randint(2, 4))):
            a[rng.randrange(n)] = hi
    elif mode == "maxfirst":
        a = [rng.randint(lo, hi - 1) for _ in range(n)]
        a[0] = hi
    else:
        a = [rng.randint(lo, hi) for _ in range(n)]
    out.append(str(n))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
