# Args: seed n mode. Prints one test. About half of the pairs are equal in every mode.
# Modes: mix (any size), cache (values near -128..127 and -5..256), big (|v| near 10^9),
# float (values above 2^24 that differ by 1 to 3), sign (a against -a).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mix"
rng = random.Random(seed)
LIM = 10 ** 9


def value():
    if mode == "cache":
        return rng.choice([rng.randint(-140, 140), rng.randint(-10, 270), rng.choice([-129, -128, 127, 128, 256, 257, -5, -6])])
    if mode == "big":
        return rng.choice([1, -1]) * rng.randint(LIM - 1000, LIM)
    if mode == "float":
        return rng.choice([1, -1]) * rng.randint(2 ** 24, LIM - 3)
    d = rng.randint(1, 10)
    v = rng.randint(0, 9) if d == 1 else rng.randint(10 ** (d - 1), min(LIM, 10 ** d - 1))
    return -v if rng.random() < 0.5 else v


lines = []
for _ in range(n):
    a = value()
    r = rng.random()
    if r < 0.5:
        b = a
    elif mode == "float":
        b = a + rng.choice([1, 2, 3]) * (1 if a > 0 else -1)
    elif mode == "sign" and a != 0:
        b = -a
    else:
        b = value()
    lines.append(f"{a} {b}")
print(n)
print("\n".join(lines))
