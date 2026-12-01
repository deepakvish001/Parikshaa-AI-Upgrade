# Args: seed n mode. Prints one test.
# Modes:
#   small  - a in 0..12, b in 1..12: many equal values (brute can check it)
#   tiny   - a in 0..99, b in 1..99: short lines, so n can be 10^5 and the input stays under 1 MiB
#   random - a in 0..10^9, b in 1..10^9 (keep n <= 45000: lines are up to 22 bytes)
#   close  - a = b - 1 or b - 2 with b near 10^9: values differ by about 10^-18, which a double can't see
#   equal  - small fractions p / q scaled up by a big factor: many equal values with huge a and b
#   big    - a and b near 10^9: every cross product is near 10^18 (breaks 32-bit arithmetic)
import random
import sys

L = 10 ** 9
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def frac():
    if mode == "small":
        return rng.randint(0, 12), rng.randint(1, 12)
    if mode == "tiny":
        return rng.randint(0, 99), rng.randint(1, 99)
    if mode == "close":
        b = rng.randint(L - 10 ** 6, L)
        return b - rng.randint(1, 2), b
    if mode == "equal":
        p, q = rng.randint(0, 6), rng.randint(1, 6)
        t = rng.randint(L // 12, L // 6)
        return p * t, q * t
    if mode == "big":
        return rng.randint(L - 10 ** 5, L), rng.randint(L - 10 ** 5, L)
    return rng.randint(0, L), rng.randint(1, L)


lines = [str(n)]
for _ in range(n):
    a, b = frac()
    lines.append(f"{a} {b}")
print("\n".join(lines))
