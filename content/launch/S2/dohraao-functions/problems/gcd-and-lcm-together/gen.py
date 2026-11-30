# Args: seed t lo hi [mode]. Prints one test: t pairs a b, each in lo..hi.
# Modes: random (default), common (both share a big factor), coprime (neighbours or near-neighbours
#        with gcd 1: huge lcm), equal (a = b), divides (one is a multiple of the other),
#        fib (neighbour Fibonacci numbers, the slowest case for Euclid), mixed (a mix of all).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
fib = [1, 2]
while fib[-1] <= hi:
    fib.append(fib[-1] + fib[-2])


def clamp(v):
    return max(lo, min(hi, v))


def gcd(a, b):
    while b:
        a, b = b, a % b
    return a


def one(kind):
    if kind == "common":
        x, y = rng.randint(1, 60), rng.randint(1, 60)
        top = max(1, hi // max(x, y))
        g = rng.randint(min(top, max(1, lo // min(x, y))), top)
        return clamp(g * x), clamp(g * y)
    if kind == "coprime":
        while True:
            a = rng.randint(lo, hi)
            b = clamp(a + rng.choice([-3, -2, -1, 1, 2, 3]))
            if gcd(a, b) == 1:
                return a, b
    if kind == "equal":
        v = rng.randint(lo, hi)
        return v, v
    if kind == "divides":
        a = rng.randint(lo, max(lo, hi // 20))
        b = clamp(a * rng.randint(1, 20))
        return (a, b) if rng.random() < 0.5 else (b, a)
    if kind == "fib":
        good = [i for i in range(1, len(fib)) if lo <= fib[i - 1] and fib[i] <= hi]
        if not good:
            return lo, lo
        i = rng.choice(good)
        return (fib[i], fib[i - 1]) if rng.random() < 0.5 else (fib[i - 1], fib[i])
    return rng.randint(lo, hi), rng.randint(lo, hi)


lines = [str(t)]
for _ in range(t):
    kind = rng.choice(["random", "common", "coprime", "equal", "divides", "fib"]) if mode == "mixed" else mode
    a, b = one(kind)
    lines.append(f"{a} {b}")
print("\n".join(lines))
