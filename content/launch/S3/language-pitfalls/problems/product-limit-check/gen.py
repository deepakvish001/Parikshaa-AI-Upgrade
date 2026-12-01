# Args: seed n mode. Prints one test: "n L", then n lines "a b".
# Modes:
#   small  - |a|, |b| <= 20 and |L| <= 60, all signs (the brute checks these)
#   random - a, b anywhere in -2*10^9..2*10^9; L is near the product of 1 random pair
#   big    - |a|, |b| >= 1.9*10^9, so every product passes 3.6*10^18 (int products wrap)
#   near   - L = x*y - d with d from 1 to 20; most pairs are (x, y) in some order and sign,
#            so a * b and L differ in the last digits only (a double cannot tell them apart)
#   signs  - |L| <= 10^12 and many negative b, so the sign of the product decides
#   edge   - every a, b from {0, 1, -1, 2*10^9, -2*10^9, 1999999999, -1999999999}
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 2 * 10**9
LMAX = 4 * 10**18


def clip(x):
    return max(-LMAX, min(LMAX, x))


pairs = []
L = 0
if mode == "small":
    L = rng.randint(-60, 60)
    pairs = [(rng.randint(-20, 20), rng.randint(-20, 20)) for _ in range(n)]
elif mode == "big":
    def big():
        return rng.choice([1, -1]) * rng.randint(V - 10**8, V)
    pairs = [(big(), big()) for _ in range(n)]
    L = clip(pairs[0][0] * pairs[0][1] + rng.randint(-10**12, 10**12))
elif mode == "near":
    x = rng.randint(V - 10**6, V)
    y = rng.randint(V - 10**6, V)
    s = rng.choice([1, -1])
    L = clip(s * x * y - rng.randint(1, 20))
    for _ in range(n):
        r = rng.random()
        if r < 0.7:
            u, v = (x, y) if rng.random() < 0.5 else (y, x)
            if s < 0:
                u = -u if rng.random() < 0.5 else u
                v = -v if u > 0 else v
            elif rng.random() < 0.5:
                u, v = -u, -v
            pairs.append((u, v))
        else:
            pairs.append((rng.randint(-V, V), rng.randint(-V, V)))
elif mode == "signs":
    L = rng.randint(-10**12, 10**12)
    for _ in range(n):
        a = rng.randint(-10**6, 10**6)
        b = -rng.randint(1, 10**6) if rng.random() < 0.6 else rng.randint(-10**6, 10**6)
        pairs.append((a, b))
elif mode == "edge":
    vals = [0, 1, -1, V, -V, V - 1, -(V - 1)]
    L = rng.choice([LMAX, -LMAX, 0, -1, 1, (V - 1) * (V - 1), -(V - 1) * (V - 1), V * (V - 1)])
    pairs = [(rng.choice(vals), rng.choice(vals)) for _ in range(n)]
else:
    pairs = [(rng.randint(-V, V), rng.randint(-V, V)) for _ in range(n)]
    a, b = rng.choice(pairs)
    L = clip(a * b + rng.randint(-10**9, 10**9))
lines = [f"{n} {L}"] + [f"{a} {b}" for a, b in pairs]
print("\n".join(lines))
