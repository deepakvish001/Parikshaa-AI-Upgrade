# Args: seed t n mode. Prints one input: t tests, each a code of n digits (mode "varied": 1..n).
# The caller keeps t * n <= 200000.
# Modes:
#   random - digits 0-9
#   small  - digits 0-2 only, so the wanted digit has many copies
#   sorted - the digits in order: no swap helps (at most 1 swap means 0 here)
#   nearly - sorted, then 1 random swap
#   zeros  - mostly 0 with a non-zero first digit, so the answer starts with 0
#   rev    - the digits in falling order
#   varied - every test has its own length from 1 to n, digits 0-3
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def code(m):
    if mode == "small":
        return [rng.choice("012") for _ in range(m)]
    if mode == "varied":
        return [rng.choice("0123") for _ in range(m)]
    if mode in ("sorted", "nearly", "rev"):
        c = sorted(rng.choice("0123456789") for _ in range(m))
        if mode == "rev":
            c.reverse()
        if mode == "nearly" and m >= 2:
            i, j = rng.sample(range(m), 2)
            c[i], c[j] = c[j], c[i]
        return c
    if mode == "zeros":
        c = ["0" if rng.random() < 0.9 else rng.choice("123456789") for _ in range(m)]
        c[0] = rng.choice("123456789")
        return c
    return [rng.choice("0123456789") for _ in range(m)]


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "varied" else n
    lines.append(str(m))
    lines.append("".join(code(m)))
print("\n".join(lines))
