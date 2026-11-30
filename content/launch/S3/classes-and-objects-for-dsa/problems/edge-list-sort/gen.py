# Args: seed m mode. Prints one test.
# Modes:
#   small   - u, v in 1..6, w in -20..20: many ties (brute can check it)
#   tiny    - u, v in 1..9, w in -9..9: short lines, so m can be 10^5 and the input stays under 1 MiB
#   random  - u, v in 1..10^5, w anywhere in -2 * 10^9..2 * 10^9 (keep m <= 38000: lines are up to 26 bytes)
#   ties    - only 3 different costs and u in 1..50: almost every order is decided by u or v
#   extreme - w near -2 * 10^9 or near 2 * 10^9: w - o.w overflows a 32-bit int (breaks subtraction in compareTo)
import random
import sys

W = 2 * 10 ** 9
N = 10 ** 5
args = sys.stdin.readline().split()
seed, m = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def edge():
    if mode == "small":
        return rng.randint(1, 6), rng.randint(1, 6), rng.randint(-20, 20)
    if mode == "tiny":
        return rng.randint(1, 9), rng.randint(1, 9), rng.randint(-9, 9)
    if mode == "ties":
        return rng.randint(1, 50), rng.randint(1, N), rng.choice([-7, 0, 1000000000])
    if mode == "extreme":
        w = rng.randint(W - 1000, W) if rng.random() < 0.5 else rng.randint(-W, -W + 1000)
        return rng.randint(1, N), rng.randint(1, N), w
    return rng.randint(1, N), rng.randint(1, N), rng.randint(-W, W)


lines = [str(m)]
for _ in range(m):
    u, v, w = edge()
    lines.append(f"{u} {v} {w}")
print("\n".join(lines))
