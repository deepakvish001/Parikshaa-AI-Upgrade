# Args: seed [mode]. Prints n on line 1 and n marks (0..100) on line 2.
# Modes: small (n 1..10, default), any (n 1..100000), large (n 90000..100000), max (n = 100000),
# full (n = 100000, every mark 100), zero (n = 100000, every mark 0).
# The marks are drawn again until total * 1000 / n is not a whole number ending in 5 (no rounding tie).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "small"
rng = random.Random(seed)
if mode == "any":
    n = rng.randint(1, 100000)
elif mode == "large":
    n = rng.randint(90000, 100000)
elif mode in ("max", "full", "zero"):
    n = 100000
else:
    n = rng.randint(1, 10)
while True:
    if mode == "full":
        marks = [100] * n
    elif mode == "zero":
        marks = [0] * n
    else:
        marks = [rng.randint(0, 100) for _ in range(n)]
    total = sum(marks)
    if not ((total * 1000) % n == 0 and (total * 1000 // n) % 10 == 5):
        break
print(n)
print(" ".join(map(str, marks)))
