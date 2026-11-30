# Args: seed t lo hi [mode]. Prints one test: t lines "n src dst" with n in lo..hi.
# Modes: random (default), big (the first test has n = hi), notc (no test has target C).
# The total number of moves, the sum of 2^n - 1, is kept at most 40000: when a drawn n would pass it,
# n is lowered until it fits (so the output stays under 900 KB).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
CAP = 40000

lines = [str(t)]
total = 0
for i in range(t):
    left = t - i - 1  # every later test needs at least 1 move
    n = hi if (mode == "big" and i == 0) else rng.randint(lo, hi)
    while total + (2**n - 1) + left > CAP:
        n -= 1
    assert 1 <= n <= 15
    total += 2**n - 1
    src, dst = rng.sample("ABC", 2)
    while mode == "notc" and dst == "C":
        src, dst = rng.sample("ABC", 2)
    lines.append(f"{n} {src} {dst}")
print("\n".join(lines))
