# Args: seed t [mode]. Prints one test: t lines "a b d".
# Modes: random (default: small a, b, d), exact (a = b^d exactly), near (a = b^d - 1 or b^d + 1),
#        huge (b^d far above 10^18: big b or big d), zero (d = 0), mixed (all of these),
#        floaty (a = b^d with b^d above 10^15, where doubles lose digits).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LIM = 10**18


def pick_power(minv=1):
    while True:
        b = rng.choice([rng.randint(2, 12), rng.randint(2, 1000), rng.randint(2, 10**6)])
        dmax = 0
        while b ** (dmax + 1) <= LIM:
            dmax += 1
        if dmax == 0:
            continue
        d = rng.randint(1, dmax)
        if b ** d >= minv:
            return b, d


def one(m):
    if m == "mixed":
        m = rng.choice(["random", "exact", "near", "huge", "zero", "floaty"])
    if m == "exact":
        b, d = pick_power()
        return b ** d, b, d
    if m == "floaty":
        b, d = pick_power(10**15)
        return b ** d, b, d
    if m == "near":
        b, d = pick_power(2)
        a = b ** d + rng.choice([-1, 1])
        if a > LIM:
            a = b ** d - 1
        return a, b, d
    if m == "huge":
        if rng.random() < 0.5:
            b = rng.randint(10**9, LIM)
            d = rng.randint(3, 60)
        else:
            b = rng.randint(2, 50)
            d = rng.randint(50, 60)
        return rng.randint(1, LIM), b, d
    if m == "zero":
        return rng.choice([1, 1, rng.randint(2, LIM)]), rng.randint(2, LIM), 0
    b = rng.randint(2, 10)
    d = rng.randint(0, 6)
    a = rng.randint(1, 2 * b ** d + 2)
    return a, b, d


lines = [str(t)]
for _ in range(t):
    lines.append("%d %d %d" % one(mode))
print("\n".join(lines))
