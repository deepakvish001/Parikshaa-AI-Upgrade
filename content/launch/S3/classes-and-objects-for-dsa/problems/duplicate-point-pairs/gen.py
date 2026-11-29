# Args: seed n mode. Prints one test: n, then n lines "x y".
# Modes:
#   small  - x, y in -2..2: many equal points (brute can check it)
#   tiny   - x, y in 0..9: short lines, so n can be 2 * 10^5 and the input stays under 1 MiB
#   same   - every point is (0, 0): the answer n (n - 1) / 2 passes int
#   pool   - points drawn from 50 random points anywhere in the range (keep n <= 43000)
#   xline  - x from 3 values, y anywhere: equal x but different y (breaks comparing only x)
#   swap   - points (a, b) and (b, a) mixed: equal coordinates in the other order
#   random - x, y anywhere in -10^9..10^9 (keep n <= 43000)
import random
import sys

L = 10 ** 9
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
pool = [(rng.randint(-L, L), rng.randint(-L, L)) for _ in range(50)]


def point():
    if mode == "small":
        return rng.randint(-2, 2), rng.randint(-2, 2)
    if mode == "tiny":
        return rng.randint(0, 9), rng.randint(0, 9)
    if mode == "same":
        return 0, 0
    if mode == "pool":
        return rng.choice(pool)
    if mode == "xline":
        return rng.choice([-L, 0, L]), rng.choice([rng.randint(-L, L), rng.randint(-5, 5)])
    if mode == "swap":
        a, b = rng.choice(pool[:5])
        return (a, b) if rng.random() < 0.5 else (b, a)
    return rng.randint(-L, L), rng.randint(-L, L)


lines = [str(n)]
for _ in range(n):
    x, y = point()
    lines.append(f"{x} {y}")
print("\n".join(lines))
