# Args: seed t mode. Prints one input: t tests, each "a b".
# Modes:
#   small  - a and b in -20..20 (every kind of gap, many odd gaps downwards)
#   tiny   - a and b in -4..4
#   oddneg - small values, and every gap b - a is negative and odd
#   big    - a and b anywhere in -2*10^9..2*10^9
#   far    - a and b on opposite sides near the ends: |b - a| passes 2^31 - 1
#   farodd - as far, with b - a negative and odd
#   mixed  - a mix of every mode above
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "big"
rng = random.Random(seed)
L = 2 * 10**9


def one(m):
    if m == "small":
        return rng.randint(-20, 20), rng.randint(-20, 20)
    if m == "tiny":
        return rng.randint(-4, 4), rng.randint(-4, 4)
    if m == "oddneg":
        a = rng.randint(-15, 25)
        return a, a - (2 * rng.randint(0, 15) + 1)
    if m in ("far", "farodd"):
        a = rng.randint(L - 10**8, L)
        b = -rng.randint(L - 10**8, L)
        if m == "farodd" and (a - b) % 2 == 0:
            b += 1
        if rng.random() < 0.5 and m == "far":
            a, b = b, a
        return a, b
    if m == "mixed":
        return one(rng.choice(["small", "oddneg", "big", "far", "farodd"]))
    return rng.randint(-L, L), rng.randint(-L, L)


lines = [str(t)]
for _ in range(t):
    a, b = one(mode)
    lines.append(f"{a} {b}")
print("\n".join(lines))
