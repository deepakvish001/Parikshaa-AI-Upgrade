# Args: seed q mode. Prints one test: q, then q lines with 1 number n each.
# mode (how each n is chosen):
#   small  - n in 1..1000
#   mid    - n in 1..10^6 (still fine for the O(n) brute force)
#   rand   - n in 1..10^12, uniform
#   square - n = s * s - 1, s * s or s * s + 1 for a random s up to 10^6 (s = isqrt(n) changes here)
#   max    - n in 10^12 - 1000 .. 10^12 (the most work for every solution)
#   int    - n in 2 * 10^8 .. 10^12: the answer is over 2^31 - 1
#   topsquare - n = s * s - 1 or s * s for s near 10^6 (the last step of a loop up to isqrt(n))
#   threshold - n in 10^8 .. 3 * 10^8: the answers lie around 2^31 and 2^32
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 10**12


def pick():
    if mode == "small":
        return rng.randint(1, 1000)
    if mode == "mid":
        return rng.randint(1, 10**6)
    if mode == "rand":
        return rng.randint(1, M)
    if mode == "square":
        s = rng.randint(2, 10**6)
        return min(M, s * s + rng.choice([-1, 0, 1]))
    if mode == "max":
        return M - rng.randint(0, 1000)
    if mode == "int":
        return rng.randint(2 * 10**8, M)
    if mode == "topsquare":
        s = rng.randint(10**6 - 2000, 10**6)
        return s * s - rng.randint(0, 1)
    if mode == "threshold":
        return rng.randint(10**8, 3 * 10**8)
    raise SystemExit("unknown mode " + mode)


ns = [pick() for _ in range(q)]
sys.stdout.write("\n".join([str(q)] + [str(x) for x in ns]) + "\n")
