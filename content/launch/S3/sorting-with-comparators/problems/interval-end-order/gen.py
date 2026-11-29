# Args: seed n mode. Prints one test.
# Modes:
#   small   - l, r in -5..5: many equal ends, equal starts and equal windows (the brute checks these)
#   random  - l, r anywhere in -2 * 10^9..2 * 10^9
#   sameend - only 3 different ends, starts spread out (the start rule decides most pairs)
#   dup     - only a handful of different windows, each repeated many times (the number decides)
#   extreme - every value within 10^4 of -2 * 10^9 or of 2 * 10^9 (differences near 4 * 10^9
#             break a comparator that subtracts and casts to int)
#   points  - l = r for every window
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LO, HI = -2 * 10**9, 2 * 10**9


def near_edge():
    if rng.random() < 0.5:
        return LO + rng.randint(0, 10**4)
    return HI - rng.randint(0, 10**4)


ends = [rng.randint(LO, HI) for _ in range(3)]
pool = []
for _ in range(5):
    a, b = sorted((rng.randint(-50, 50), rng.randint(-50, 50)))
    pool.append((a, b))
lines = [str(n)]
for _ in range(n):
    if mode == "small":
        a, b = sorted((rng.randint(-5, 5), rng.randint(-5, 5)))
    elif mode == "sameend":
        b = rng.choice(ends)
        a = rng.randint(LO, b)
    elif mode == "dup":
        a, b = rng.choice(pool)
    elif mode == "extreme":
        a, b = sorted((near_edge(), near_edge()))
    elif mode == "points":
        a = b = rng.randint(LO, HI)
    else:
        a, b = sorted((rng.randint(LO, HI), rng.randint(LO, HI)))
    lines.append(f"{a} {b}")
print("\n".join(lines))
