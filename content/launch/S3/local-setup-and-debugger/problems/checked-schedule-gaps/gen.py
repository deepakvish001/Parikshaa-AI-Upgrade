# Args: seed n mode. Prints one test: n distinct times in a random order.
# Modes:
#   small  - times in -30..30 (the brute checks these)
#   random - times anywhere in -2 * 10^9 .. 2 * 10^9
#   far    - 2 groups, one near -2 * 10^9 and one near 2 * 10^9: the largest gap passes
#            2147483647 (an int gap wraps around)
#   ties   - times on a grid of equal steps with some points removed: several pairs share the
#            largest gap (the FIRST one must be printed)
#   dense  - times in -99999..99999, so many of them fit in 1 MiB
#   sorted - like random, but the input is already in increasing order
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = 2 * 10**9
if mode == "small":
    times = rng.sample(range(-30, 31), n)
elif mode == "dense":
    times = rng.sample(range(-99999, 100000), n)
elif mode == "far":
    k = rng.randint(1, n - 1)
    left = rng.sample(range(-L, -L + 10**6), k)
    right = rng.sample(range(L - 10**6, L + 1), n - k)
    times = left + right
elif mode == "ties":
    # a grid of equal steps; drop d points, never 2 next to each other, so every dropped point
    # makes a gap of 2 steps, and with d >= 2 several pairs share the largest gap
    d = max(1, n // 3)
    size = n + d
    step = rng.randint(1, max(1, (2 * L) // size))
    start = rng.randint(-L, L - step * (size - 1))
    drop = set(rng.sample(range(1, size - 1, 2), d))
    times = [start + step * i for i in range(size) if i not in drop]
else:
    s = set()
    while len(s) < n:
        s.add(rng.randint(-L, L))
    times = list(s)
if mode == "sorted":
    times.sort()
else:
    rng.shuffle(times)
print(n)
print(" ".join(map(str, times)))
