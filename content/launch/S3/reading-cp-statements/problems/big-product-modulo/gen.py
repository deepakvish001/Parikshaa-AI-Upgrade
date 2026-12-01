# Args: seed t n mode. Prints one input: t tests, each with n values (mode "varied": 1..n values).
# The caller keeps t * n <= 80000.
# Modes:
#   small  - values from -5 to 5 (the brute checks these)
#   random - values anywhere in -10^9..10^9
#   pos    - values in 10^9 - 1000 .. 10^9: every product of 3 residues passes 2^63
#   big    - |value| in 10^9 - 1000 .. 10^9 with a random sign
#   neg    - only negative values, so an odd count gives a negative product
#   zeros  - mostly 0, so the product is often 0 and only a few pairs count
#   varied - every test has its own length from 1 to n, values from -20 to 20
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
V = 10**9


def value():
    if mode == "small":
        return rng.randint(-5, 5)
    if mode == "pos":
        return rng.randint(V - 1000, V)
    if mode == "big":
        return rng.choice([-1, 1]) * rng.randint(V - 1000, V)
    if mode == "neg":
        return -rng.randint(1, V)
    if mode == "zeros":
        return 0 if rng.random() < 0.85 else rng.randint(-V, V)
    if mode == "varied":
        return rng.randint(-20, 20)
    return rng.randint(-V, V)


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "varied" else n
    lines.append(str(m))
    lines.append(" ".join(str(value()) for _ in range(m)))
print("\n".join(lines))
