# Args: seed t mode. Prints one test.
# Modes:
#   small  - a, b in 1..100
#   tiny   - a, b in 1..999 (short lines, so t can be 10^5 and the input stays under 1 MiB)
#   random - a, b spread over every size from 1 to 10^18 (log-uniform)
#   big    - a, b in 10^17..10^18
#   far    - a in 1..10, b near 10^18 (answers close to 60)
#   near   - b = a * 2^k - 1, a * 2^k or a * 2^k + 1 with big numbers (breaks log2 in double)
#   exact  - b = a * 2^k exactly (breaks a <= b)
import random
import sys

TOP = 10 ** 18
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def spread():
    digits = rng.randint(1, 18)
    return rng.randint(1, min(TOP, 10 ** digits))


def power_pair():
    a = spread()
    most = 0
    while a * 2 ** (most + 1) <= TOP:
        most += 1
    return a, a * 2 ** rng.randint(0, most)


def pair():
    if mode == "small":
        return rng.randint(1, 100), rng.randint(1, 100)
    if mode == "tiny":
        return rng.randint(1, 999), rng.randint(1, 999)
    if mode == "big":
        return rng.randint(TOP // 10, TOP), rng.randint(TOP // 10, TOP)
    if mode == "far":
        return rng.randint(1, 10), rng.randint(TOP - 10 ** 12, TOP)
    if mode == "exact":
        return power_pair()
    if mode == "near":
        a, b = power_pair()
        b += rng.choice([-1, 0, 1, 1])
        return a, max(1, min(TOP, b))
    return spread(), spread()


lines = [str(t)]
for _ in range(t):
    a, b = pair()
    lines.append(f"{a} {b}")
print("\n".join(lines))
