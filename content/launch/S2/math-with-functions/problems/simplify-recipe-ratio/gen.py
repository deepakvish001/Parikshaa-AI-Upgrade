# Args: seed t lo hi [mode]. Prints one test: t, then t lines "a b" with a, b in lo..hi.
# Modes: random (default), common (a and b share a hidden factor G, so the gcd is big),
#        equal (a = b, the answer is 1:1), bigfactor (the common factor has a prime 7 or more).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
PRIMES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 101, 997, 10007, 1000003]


def multiple_of(g):
    m_lo = max(1, (lo + g - 1) // g)
    return g * rng.randint(m_lo, hi // g)


lines = [str(t)]
for _ in range(t):
    if mode == "common":
        g = rng.randint(1, max(1, int(hi ** 0.5)))
        a, b = multiple_of(g), multiple_of(g)
    elif mode == "equal":
        a = rng.randint(lo, hi)
        b = a
    elif mode == "bigfactor":
        g = rng.choice([p for p in PRIMES if p * 2 <= hi])
        while g * 13 <= hi and rng.random() < 0.5:
            g *= rng.choice([1, 2, 3, 5, 7, 11, 13])
        a, b = multiple_of(g), multiple_of(g)
    else:
        a, b = rng.randint(lo, hi), rng.randint(lo, hi)
    lines.append(f"{a} {b}")
print("\n".join(lines))
