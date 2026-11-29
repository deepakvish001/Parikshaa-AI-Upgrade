# Args: seed n k mode. Prints one test: n and k, then n values. k = 0 means a random k in 1..n,
# and k = -1 means k = n / 2 (the slowest case for recomputing every window).
# Modes:
#   random  - values anywhere in -2 * 10^9 .. 2 * 10^9 (keep n <= 8 * 10^4 to stay under 1 MiB)
#   small   - values -5 .. 5, so copies are common (the brute checks these)
#   dup     - values from a pool of 4, so the window often holds several copies of its max or min
#   extreme - values within 1000 of -2 * 10^9 or 2 * 10^9, so max - min passes 2^31
#   mid     - values in -10^7 .. 10^7 (for n = 10^5)
#   tiny    - values 0 .. 9, 1 digit each (a short file for the largest n)
#   mono    - a rising run, then a falling run
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 2 * 10**9
if k == 0:
    k = rng.randint(1, n)
elif k == -1:
    k = max(1, n // 2)
if mode == "small":
    a = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "dup":
    pool = [rng.randint(-M, M) for _ in range(4)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "extreme":
    a = [rng.choice([-M + rng.randint(0, 1000), M - rng.randint(0, 1000)]) for _ in range(n)]
elif mode == "mid":
    a = [rng.randint(-10**7, 10**7) for _ in range(n)]
elif mode == "tiny":
    a = [rng.randint(0, 9) for _ in range(n)]
elif mode == "mono":
    h = n // 2
    step = (2 * M) // max(1, n)
    a = [-M + i * step for i in range(h)] + [M - i * step for i in range(n - h)]
else:
    a = [rng.randint(-M, M) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
