# Args: seed t lo hi [mode]. Prints one test: t, then t numbers in lo..hi, one per line.
# Modes: random (default), lengths (first a random digit count, then a number of that length),
#        edges (powers of ten, numbers 10^k - 1, and 0, inside lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
edges = sorted(set(v for k in range(19) for v in (10 ** k, 10 ** k - 1, 10 ** (k + 1) - 1) if lo <= v <= hi) | ({0} if lo == 0 else set()) | ({10 ** 18} if hi >= 10 ** 18 else set()))


def by_length():
    while True:
        d = rng.randint(1, 19)
        a = 0 if d == 1 else 10 ** (d - 1)
        b = 10 ** d - 1
        a, b = max(a, lo), min(b, hi)
        if a <= b:
            return rng.randint(a, b)


lines = [str(t)]
for _ in range(t):
    if mode == "lengths":
        v = by_length()
    elif mode == "edges":
        v = rng.choice(edges)
    else:
        v = rng.randint(lo, hi)
    lines.append(str(v))
print("\n".join(lines))
