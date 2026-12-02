# Args: seed t maxn maxk mode. Prints one test: t trips, each "n k".
# Modes:
#   random   - n uniform in 1..maxn, k uniform in 1..maxk
#   near     - n close to k or to 2k (within 3), where the cases flip
#   evenonly - n even and k odd with 2k <= n: only the all-even split works
#   none     - only trips with no split (n < k, or n odd with k even, or n even, k odd, n < 2k)
#   big      - n close to maxn, k uniform in 1..maxk
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn, maxk = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def possible(n, k):
    return (n >= k and (n - k) % 2 == 0) or (n >= 2 * k and n % 2 == 0)


lines = [str(t)]
for _ in range(t):
    k = rng.randint(1, maxk)
    if mode == "near":
        n = max(1, min(maxn, rng.choice([k, 2 * k]) + rng.randint(-3, 3)))
    elif mode == "evenonly":
        k = rng.randrange(1, maxk + 1, 2) if maxk >= 1 else 1
        lo = 2 * k
        n = rng.randrange(lo, max(lo, maxn) + 1, 2) if lo <= maxn else lo
        n = min(n, maxn - (maxn % 2)) if lo <= maxn else lo
    elif mode == "none":
        n = rng.randint(1, maxn)
        tries = 0
        while possible(n, k) and tries < 60:
            k = rng.randint(1, maxk)
            n = rng.randint(1, min(maxn, 2 * k + 3))
            tries += 1
        if possible(n, k):
            n, k = 1, 2
    elif mode == "big":
        n = rng.randint(max(1, maxn - 1000), maxn)
    else:
        n = rng.randint(1, maxn)
    lines.append(f"{n} {k}")
print("\n".join(lines))
