# Args: seed t mode. Prints one test: t, then t lines with 1 number x each.
# Modes:
#   small  - x up to 5488: a^3 + b^3 with b <= 14, or random up to 3000 (the brute checks it)
#   hit    - x = a^3 + b^3 for random 1 <= a <= b, x <= 10^12
#   near   - x = a^3 + b^3 + 1 or - 1 (mostly 0 ways)
#   twice  - x = 2 * a^3: only the pair a = b
#   taxi   - numbers with 2 or 3 ways: small ones and small ones times k^3
#   big    - random x close to 10^12
#   mixed  - a mix of all the kinds above, x up to 10^12
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 10 ** 12


def hit():
    while True:
        a = rng.randint(1, 9999)
        b = rng.randint(a, 9999)
        if a ** 3 + b ** 3 <= LIM:
            return a ** 3 + b ** 3


def taxis():
    seen = {}
    for a in range(1, 400):
        for b in range(a, 400):
            v = a ** 3 + b ** 3
            seen[v] = seen.get(v, 0) + 1
    base = sorted(v for v, c in seen.items() if c >= 2)
    return base


TAXI = taxis() if mode in ("taxi", "mixed") else []


def one(kind):
    if kind == "small":
        if rng.random() < 0.6:
            a = rng.randint(1, 14)
            return a ** 3 + rng.randint(a, 14) ** 3
        return rng.randint(1, 3000)
    if kind == "hit":
        return hit()
    if kind == "near":
        while True:
            v = hit() + rng.choice([-1, 1])
            if 1 <= v <= LIM:
                return v
    if kind == "twice":
        return 2 * rng.randint(1, 7937) ** 3
    if kind == "taxi":
        while True:
            v = rng.choice(TAXI) * rng.randint(1, 60) ** 3
            if v <= LIM:
                return v
    return rng.randint(LIM - 10 ** 9, LIM)


kinds = ["hit", "near", "twice", "taxi", "big"]
xs = [one(rng.choice(kinds) if mode == "mixed" else mode) for _ in range(t)]
print(str(t) + "\n" + "\n".join(map(str, xs)))
