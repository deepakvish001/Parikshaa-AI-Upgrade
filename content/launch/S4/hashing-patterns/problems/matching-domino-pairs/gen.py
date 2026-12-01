# Args: seed n vmax mode. Prints one test: n, then n lines "a b" (the 2 numbers on each tile).
# Size note: the stated limits are n <= 2 * 10^5 and a, b <= 10^9, but 2 * 10^5 tiles with 10-digit numbers
# would be about 4.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit
# numbers (vmax 9), the tests with 3-digit numbers stop at 10^5 tiles, and the tests with numbers up to
# 10^9 stop at about 4 * 10^4 tiles.
# mode:
#   rand    - a and b uniform in 1..vmax
#   few     - the tiles come from a small pool of number pairs, each tile turned at random (many matches)
#   same    - every tile shows the same 2 numbers, turned at random (the most pairs: n * (n - 1) / 2)
#   double  - every tile is a double (a = b), from a small pool
#   sumtrap - tiles whose 2 numbers add up to the same few totals but are mostly different pairs
#             (catches a key made from a + b)
#   flip    - pairs from a pool, each written as (x, y) or (y, x) with x != y (catches a key that is not turned)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


def turn(x, y):
    return (x, y) if rng.random() < 0.5 else (y, x)


def pool(k):
    return [(rng.randint(1, vmax), rng.randint(1, vmax)) for _ in range(k)]


tiles = []
if mode == "rand":
    tiles = [(rng.randint(1, vmax), rng.randint(1, vmax)) for _ in range(n)]
elif mode == "few":
    p = pool(max(1, min(n // 3 + 1, rng.randint(2, 12))))
    tiles = [turn(*rng.choice(p)) for _ in range(n)]
elif mode == "same":
    x, y = rng.randint(1, vmax), rng.randint(1, vmax)
    tiles = [turn(x, y) for _ in range(n)]
elif mode == "double":
    p = [rng.randint(1, vmax) for _ in range(rng.randint(1, 6))]
    tiles = []
    for _ in range(n):
        v = rng.choice(p)
        tiles.append((v, v))
elif mode == "sumtrap":
    totals = [rng.randint(max(2, vmax // 2), vmax + 1) for _ in range(rng.randint(1, 3))]
    for _ in range(n):
        s = rng.choice(totals)
        lo = rng.randint(max(1, s - vmax), min(vmax, s - 1))
        tiles.append(turn(lo, s - lo))
elif mode == "flip":
    p = []
    while len(p) < max(1, rng.randint(2, 9)):
        x, y = rng.randint(1, vmax), rng.randint(1, vmax)
        if x != y or vmax == 1:
            p.append((x, y))
    tiles = [turn(*rng.choice(p)) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

lines = [str(n)] + [f"{a} {b}" for a, b in tiles]
sys.stdout.write("\n".join(lines) + "\n")
