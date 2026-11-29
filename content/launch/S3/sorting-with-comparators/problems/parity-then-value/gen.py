# Args: seed n mode. Prints one test.
# Modes:
#   small   - values in -10..10 (many repeats; the brute checks these)
#   random  - values anywhere in -10^9..10^9
#   negodd  - mostly negative odd numbers, some even ones (breaks the test x % 2 == 1)
#   allodd  - only odd numbers, half of them negative
#   dup     - only 6 different values
#   extreme - values within 5 of -10^9 or of 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9
pool = [rng.randint(-20, 20) for _ in range(6)]
vals = []
for _ in range(n):
    if mode == "small":
        x = rng.randint(-10, 10)
    elif mode == "negodd":
        x = -(2 * rng.randint(0, B // 2 - 1) + 1) if rng.random() < 0.7 else 2 * rng.randint(-B // 2, B // 2)
    elif mode == "allodd":
        x = 2 * rng.randint(-B // 2, B // 2 - 1) + 1
    elif mode == "dup":
        x = rng.choice(pool)
    elif mode == "extreme":
        x = rng.choice([-B, B]) + (rng.randint(0, 5) if rng.random() < 0.5 else 0) * (1 if rng.random() < 0.5 else -1)
        x = max(-B, min(B, x))
    else:
        x = rng.randint(-B, B)
    vals.append(x)
print(n)
print(" ".join(map(str, vals)))
