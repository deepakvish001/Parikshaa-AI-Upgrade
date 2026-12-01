# Args: seed n lo hi [mode]. Prints one test: n, then n coach numbers on one line.
# Modes: random (default); distinct (all numbers different, needs hi - lo + 1 >= n);
# palin (the list reads the same both ways); midpair (random, but the two middle numbers are different).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "distinct":
    a = rng.sample(range(lo, hi + 1), n)
elif mode == "palin":
    half = [rng.randint(lo, hi) for _ in range((n + 1) // 2)]
    a = half + half[:n // 2][::-1]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "midpair" and n >= 2:
        m = n // 2
        while a[m - 1] == a[m]:
            a[m] = rng.randint(lo, hi)
print(n)
print(" ".join(map(str, a)))
