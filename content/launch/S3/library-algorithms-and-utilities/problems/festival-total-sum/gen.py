# Args: seed n mode. Prints one test: n amounts in 1..2*10^9.
# Modes:
#   random - amounts anywhere in 1..2*10^9 (the total overflows int as soon as n > 1 or so)
#   big    - amounts in 2*10^9-1000..2*10^9: many ties at the top, the largest totals
#   ties   - amounts from 5 values; the largest of them appears many times
#   small  - amounts in 1..100 (the total fits in int; many ties)
#   asc    - rising amounts: the largest is at the end
#   desc   - falling amounts: the largest is at the start
#   equal  - every amount is the same
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9

if mode == "big":
    a = [rng.randint(M - 1000, M) for _ in range(n)]
elif mode == "ties":
    pool = rng.sample(range(10**9, M + 1), 5)
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "small":
    a = [rng.randint(1, 100) for _ in range(n)]
elif mode in ("asc", "desc"):
    a = sorted(rng.randint(1, M) for _ in range(n))
    if mode == "desc":
        a.reverse()
elif mode == "equal":
    a = [rng.randint(1, M)] * n
else:
    a = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
