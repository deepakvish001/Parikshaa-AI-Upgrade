# Args: seed hi [mode]. Prints "a b c" with -hi <= a, b, c <= hi and a != 0 (1 <= hi <= 1000000).
# Modes: any (default), zero (the discriminant is exactly 0: a * (x - r)^2), near (the discriminant is close to 0).
import random
import sys

args = sys.stdin.readline().split()
seed, hi = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)


def nonzero():
    return rng.randint(1, hi) * rng.choice([-1, 1])


if mode == "zero":
    k = 1
    while (k + 1) * (k + 1) <= hi:
        k += 1
    r = rng.randint(-k, k)
    room = hi // max(1, r * r, 2 * abs(r))
    a = rng.randint(1, room) * rng.choice([-1, 1])
    b, c = -2 * a * r, a * r * r
elif mode == "near":
    a = nonzero()
    b = rng.randint(-hi, hi)
    c = round(b * b / (4 * a)) + rng.randint(-1, 1)
    c = max(-hi, min(hi, c))
else:
    a, b, c = nonzero(), rng.randint(-hi, hi), rng.randint(-hi, hi)
print(a, b, c)
