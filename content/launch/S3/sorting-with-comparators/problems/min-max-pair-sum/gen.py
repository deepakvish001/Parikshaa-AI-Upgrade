# Args: seed n mode. Prints one test: n, then 2n job times.
# Modes:
#   small   - times 1..20 (with n small, the brute tries every pairing)
#   random  - times 1..2 * 10^9
#   big     - times 1.5 * 10^9..2 * 10^9: every pair sum is above 2^31 - 1 (breaks a 32-bit sum)
#   dup     - only 3 different times
#   tiny    - times 1..100
#   twohump - half the jobs short (1..1000), half long (near 2 * 10^9)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 2 * 10 ** 9


def job(k):
    if mode == "small":
        return rng.randint(1, 20)
    if mode == "big":
        return rng.randint(B - 5 * 10 ** 8, B)
    if mode == "dup":
        return rng.choice([3, 999999, B])
    if mode == "tiny":
        return rng.randint(1, 100)
    if mode == "twohump":
        return rng.randint(1, 1000) if k % 2 == 0 else rng.randint(B - 1000, B)
    return rng.randint(1, B)


vals = [job(k) for k in range(2 * n)]
rng.shuffle(vals)
print(n)
print(" ".join(map(str, vals)))
