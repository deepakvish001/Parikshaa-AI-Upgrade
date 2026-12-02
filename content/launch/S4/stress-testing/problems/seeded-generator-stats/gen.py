# Args: seed n mode. Prints one test: "n A C x0 lo hi" on 1 line.
# M = 2^31 - 1. Modes (A, C, x0 are random below M unless the mode says otherwise):
#   random - lo and hi random in -10^9..10^9
#   wide   - lo near -10^9 and hi near 10^9 (a width near 2 * 10^9)
#   small  - a small range: lo random in -50..50, hi = lo + 0..20
#   bigA   - A and x0 near M (the largest products A * x)
#   tinyA  - A in 2..9, C and x0 below 100, range -9..9: products stay small for a while
#   top    - lo and hi near 10^9 (a sum near n * 10^9, past 32 bits)
#   bottom - lo and hi near -10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 ** 31 - 1
A, C, x0 = rng.randrange(M), rng.randrange(M), rng.randrange(M)
if mode == "wide":
    lo, hi = -10 ** 9 + rng.randint(0, 1000), 10 ** 9 - rng.randint(0, 1000)
elif mode == "small":
    lo = rng.randint(-50, 50)
    hi = lo + rng.randint(0, 20)
elif mode == "bigA":
    A, x0 = M - 1 - rng.randint(0, 1000), M - 1 - rng.randint(0, 1000)
    lo, hi = sorted(rng.randint(-10 ** 9, 10 ** 9) for _ in range(2))
elif mode == "tinyA":
    A, C, x0 = rng.randint(2, 9), rng.randint(0, 99), rng.randint(0, 99)
    lo, hi = -9, 9
elif mode == "top":
    lo, hi = 10 ** 9 - rng.randint(0, 1000), 10 ** 9
elif mode == "bottom":
    lo, hi = -10 ** 9, -10 ** 9 + rng.randint(0, 1000)
else:
    lo, hi = sorted(rng.randint(-10 ** 9, 10 ** 9) for _ in range(2))
print(n, A, C, x0, lo, hi)
