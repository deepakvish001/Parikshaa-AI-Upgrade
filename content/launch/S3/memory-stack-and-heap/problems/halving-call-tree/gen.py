# Args: seed t mode. Prints one test.
# Modes:
#   small  - n in 0..1000 (the brute simulation can run it)
#   random - a random bit length b in 0..60, then n with exactly b bits (n <= 10^18)
#   pow    - n = 2^k or 2^k - 1 (the edges of each bit length)
#   high   - bit length 31..60 (the call count no longer fits in 32 bits)
import random
import sys

LIMIT = 10 ** 18
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def with_bits(b):
    if b == 0:
        return 0
    return rng.randint(1 << (b - 1), min((1 << b) - 1, LIMIT))


def pick():
    if mode == "small":
        return rng.randint(0, 1000)
    if mode == "pow":
        k = rng.randint(0, 59)
        return max(0, (1 << k) - rng.randint(0, 1))
    if mode == "high":
        return with_bits(rng.randint(31, 60))
    return with_bits(rng.randint(0, 60))


lines = [str(t)] + [str(pick()) for _ in range(t)]
print("\n".join(lines))
