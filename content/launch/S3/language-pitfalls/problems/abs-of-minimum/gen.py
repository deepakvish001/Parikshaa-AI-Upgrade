# Args: seed n mode. Prints one test: n, then n readings (32-bit signed integers).
# Modes:
#   small  - readings from -5 to 5 (many ties; the brute checks these)
#   random - readings from the whole 32-bit range
#   min    - random readings, and -2147483648 at 1 to 3 random places
#   edge   - only the 4 extreme values: -2147483648, -2147483647, 2147483647, 0
#   ties   - every reading is v or -v for 1 big v, so the earliest one must win
#   late   - the largest reading appears only near the end, after many near-misses
#   minfirst - -2147483648 first, then readings with any absolute value up to 2147483647
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LO, HI = -2**31, 2**31 - 1
if mode == "small":
    a = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "min":
    a = [rng.randint(LO + 1, HI) for _ in range(n)]
    for _ in range(rng.randint(1, 3)):
        a[rng.randrange(n)] = LO
elif mode == "edge":
    a = [rng.choice([LO, LO + 1, HI, 0]) for _ in range(n)]
elif mode == "ties":
    v = rng.randint(10**8, HI)
    a = [rng.choice([v, -v, rng.randint(-10**8, 10**8)]) for _ in range(n)]
elif mode == "late":
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    a[rng.randrange(max(0, n - 5), n)] = rng.choice([HI, LO + 1, LO])
elif mode == "minfirst":
    a = [LO] + [rng.randint(LO + 1, HI) for _ in range(n - 1)]
else:
    a = [rng.randint(LO, HI) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
