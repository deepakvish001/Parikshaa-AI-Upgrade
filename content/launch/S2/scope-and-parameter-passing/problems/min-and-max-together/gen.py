# Args: seed t total lo hi [mode]. Prints one test with t lists and total numbers in all.
# Modes: random (default), single (every list has 1 number; total is ignored),
#        equal (all numbers in a list are the same), sorted (each list grows), desc (each list shrinks).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "single":
    sizes = [1] * t
else:
    cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [total])]
lines = [str(t)]
for n in sizes:
    if mode == "equal":
        a = [rng.randint(lo, hi)] * n
    else:
        a = [rng.randint(lo, hi) for _ in range(n)]
        if mode == "sorted":
            a.sort()
        elif mode == "desc":
            a.sort(reverse=True)
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
