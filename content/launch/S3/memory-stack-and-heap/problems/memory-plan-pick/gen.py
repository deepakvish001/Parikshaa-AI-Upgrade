# Args: seed t mode. Prints one test.
# Modes:
#   small   - n in 1..1000, any M (always INT)
#   random  - n spread over 1..10^10 (random number of digits), M in 1..1024
#   edge    - n at or one past a plan's border: L/4, L, 8L (L = M * 2^20)
#   bitedge - n = 8L + r with r in 1..7 (BIT with floor, NONE with ceil), or exactly 8L
#   big     - n near 10^10 (needs 64-bit numbers)
import random
import sys

MB = 1 << 20
NMAX = 10 ** 10
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def query():
    m = rng.randint(1, 1024)
    lim = m * MB
    if mode == "small":
        return rng.randint(1, 1000), m
    if mode == "edge":
        n = rng.choice([lim // 4, lim, 8 * lim]) + rng.choice([0, 0, 1])
        return min(n, NMAX), m
    if mode == "bitedge":
        m = rng.randint(1, NMAX // (8 * MB) - 1)
        n = 8 * m * MB + rng.choice([0, 1, 2, 3, 4, 5, 6, 7])
        return n, m
    if mode == "big":
        return rng.randint(NMAX - 10 ** 6, NMAX), m
    digits = rng.randint(1, 10)
    return min(NMAX, rng.randint(10 ** (digits - 1), 10 ** digits)), m


lines = [str(t)]
for _ in range(t):
    n, m = query()
    lines.append(f"{n} {m}")
print("\n".join(lines))
