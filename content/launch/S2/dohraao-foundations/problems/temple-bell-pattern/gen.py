# Args: seed t lo hi [mode]. Prints one test: t bell counts n with lo <= n <= hi.
# Modes: random (default), same (every n equal to hi), small-first (1 and 2 mixed in),
#        up (n grows test by test).
# The caller keeps t * hi within the limit on the sum of n (5*10^4).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
ns = []
for k in range(t):
    if mode == "same":
        ns.append(hi)
    elif mode == "small-first":
        ns.append(rng.choice([1, 2, rng.randint(lo, hi)]))
    elif mode == "up":
        ns.append(lo + (hi - lo) * k // max(t - 1, 1))
    else:
        ns.append(rng.randint(lo, hi))
print(t)
print("\n".join(map(str, ns)))
