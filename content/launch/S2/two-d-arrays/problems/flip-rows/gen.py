# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), flat (every value is hi), palin (every row reads the same both ways),
#        samecols (every row is one value repeated, so mirroring changes nothing but flipping does).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
g = []
for r in range(n):
    if mode == "flat":
        row = [hi] * m
    elif mode == "palin":
        half = [rng.randint(lo, hi) for _ in range((m + 1) // 2)]
        row = half + half[: m // 2][::-1]
    elif mode == "samecols":
        row = [rng.randint(lo, hi)] * m
    else:
        row = [rng.randint(lo, hi) for _ in range(m)]
    g.append(row)
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")
