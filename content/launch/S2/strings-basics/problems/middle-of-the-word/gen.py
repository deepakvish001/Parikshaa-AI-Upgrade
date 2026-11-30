# Args: seed t lo hi [mode]. Prints one test: t words of small letters, each of length lo..hi.
# Modes: random (default), odd (only odd lengths), even (only even lengths).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    if mode == "odd" and n % 2 == 0:
        n = n + 1 if n + 1 <= hi else n - 1
    if mode == "even" and n % 2 == 1:
        n = n + 1 if n + 1 <= hi else n - 1
    lines.append("".join(rng.choice(LOWER) for _ in range(n)))
print("\n".join(lines))
