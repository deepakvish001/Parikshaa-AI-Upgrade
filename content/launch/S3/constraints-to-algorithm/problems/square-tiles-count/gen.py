# Args: seed t mode. Prints one test.
# Modes:
#   small  - n in 1..300 (brute can check it)
#   tiny   - n in 1..10^6 (short lines, so t can be 10^5 and input and output stay under 1 MiB)
#   random - n anywhere in 1..10^18
#   spread - n = a random number of 1 to 18 digits, so every size shows up
#   near   - n = k * k - 1, k * k or k * k + 1 for k in 10^8..10^9 (breaks a float square root with no fix)
#   top    - n in 10^18 - 10^6..10^18 (the largest values)
import random
import sys

LIMIT = 10 ** 18
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def one():
    if mode == "small":
        return rng.randint(1, 300)
    if mode == "tiny":
        return rng.randint(1, 10 ** 6)
    if mode == "spread":
        digits = rng.randint(1, 18)
        return rng.randint(10 ** (digits - 1), 10 ** digits - 1)
    if mode == "near":
        k = rng.randint(10 ** 8, 10 ** 9)
        return min(LIMIT, k * k + rng.choice([-1, -1, 0, 1]))
    if mode == "top":
        return rng.randint(LIMIT - 10 ** 6, LIMIT)
    return rng.randint(1, LIMIT)


lines = [str(t)] + [str(one()) for _ in range(t)]
print("\n".join(lines))
