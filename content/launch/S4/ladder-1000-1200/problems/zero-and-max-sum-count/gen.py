# Args: seed t maxn maxk mode. Prints one test: t, then t lines "n k".
# Modes:
#   random  - n uniform in 1..maxn, k uniform in 1..maxk
#   big     - n and k both in the top 1% of their ranges
#   mult    - n is a multiple of 10^9 + 7 (the answer is 0), k random
#   fermat  - n is a multiple of 10^9 + 7 and k a multiple of 10^9 + 6 (catches k % (MOD - 1))
#   one     - n = 1 (the answer is 1), k random
#   minus   - n = 10^9 + 6 (that is -1 modulo 10^9 + 7), k random: the answer is 1 or 10^9 + 6
#   low32   - k is a multiple of 2^32 plus 0..3 (catches k read or kept as a 32-bit int)
import random
import sys

MOD = 1_000_000_007
args = sys.stdin.readline().split()
seed, t, maxn, maxk = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    n = rng.randint(1, maxn)
    k = rng.randint(1, maxk)
    if mode == "big":
        n = rng.randint(max(1, maxn - maxn // 100), maxn)
        k = rng.randint(max(1, maxk - maxk // 100), maxk)
    elif mode == "mult":
        n = MOD * rng.randint(1, max(1, maxn // MOD))
    elif mode == "fermat":
        n = MOD * rng.randint(1, max(1, maxn // MOD))
        k = (MOD - 1) * rng.randint(1, max(1, maxk // (MOD - 1)))
    elif mode == "low32":
        k = 2**32 * rng.randint(1, max(1, (maxk - 3) // 2**32)) + rng.randint(0, 3)
    elif mode == "one":
        n = 1
    elif mode == "minus":
        n = MOD - 1
    lines.append(f"{n} {k}")
print("\n".join(lines))
