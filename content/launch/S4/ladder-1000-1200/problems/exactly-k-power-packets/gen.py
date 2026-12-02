# Args: seed t maxn mode. Prints one test: t, then t lines "n k".
# Modes:
#   random   - n uniform in 1..maxn, k uniform in 1..n + 5 (some answers are NO)
#   feasible - k uniform between the set bits of n and n (always YES)
#   low      - k below the number of set bits of n (always NO); n with many set bits
#   high     - k = n + 1 .. n + 10 (always NO)
#   ends     - k is exactly the number of set bits of n, or exactly n (YES at both ends)
#   bigk     - n in the top 1% of 1..maxn and k in n - 1000 .. n (YES, almost everything
#              split into 1-gram packets: the slowest case for one split at a time)
#   pow2     - n is a power of two, k uniform in 1..n (only 1 starting packet)
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    n = rng.randint(1, maxn)
    pop = bin(n).count("1")
    if mode == "feasible":
        k = rng.randint(pop, n)
    elif mode == "low":
        n = rng.randint(3, max(3, maxn))
        if bin(n).count("1") == 1:
            n -= 1  # a power of two minus 1 has many set bits
        pop = bin(n).count("1")
        k = rng.randint(1, pop - 1)
    elif mode == "high":
        k = n + rng.randint(1, 10)
    elif mode == "ends":
        k = pop if rng.random() < 0.5 else n
    elif mode == "bigk":
        n = rng.randint(max(1, maxn - maxn // 100), maxn)
        k = rng.randint(max(1, n - 1000), n)
        k = max(k, bin(n).count("1"))
    elif mode == "pow2":
        n = 1 << rng.randint(0, maxn.bit_length() - 1)
        k = rng.randint(1, n)
    else:
        k = rng.randint(1, n + 5)
    k = max(1, min(k, 10**9))
    lines.append(f"{n} {k}")
print("\n".join(lines))
