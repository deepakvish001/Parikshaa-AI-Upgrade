# Args: seed t maxp maxq [mode]. Prints one test: t fractions p q with 0 <= p <= maxp, 1 <= q <= maxq.
# Modes: random (default), common (both sides share a big factor), zero (about a third have p = 0),
#        equal (p = q), coprime (already in lowest terms), fib (neighbour Fibonacci numbers, the slowest
#        case for Euclid), mixed (a mix of all of them).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxp, maxq = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
fib = [1, 2]
while fib[-1] <= max(maxp, maxq):
    fib.append(fib[-1] + fib[-2])


def gcd(a, b):
    while b:
        a, b = b, a % b
    return a


def one(kind):
    if kind == "zero":
        if rng.random() < 0.35:
            return 0, rng.randint(1, maxq)
        kind = "common"
    if kind == "common":
        x, y = rng.randint(1, 50), rng.randint(1, 50)
        g = rng.randint(1, max(1, min(maxp // x, maxq // y)))
        return g * x, g * y
    if kind == "equal":
        v = rng.randint(1, min(maxp, maxq))
        return v, v
    if kind == "coprime":
        while True:
            p, q = rng.randint(1, maxp), rng.randint(1, maxq)
            if gcd(p, q) == 1:
                return p, q
    if kind == "fib":
        good = [i for i in range(1, len(fib)) if fib[i] <= maxp and fib[i - 1] <= maxq]
        if not good:
            return 1, 1
        i = rng.choice(good)
        return (fib[i], fib[i - 1]) if rng.random() < 0.5 or fib[i] > maxq else (fib[i - 1], fib[i])
    return rng.randint(0, maxp), rng.randint(1, maxq)


lines = [str(t)]
for _ in range(t):
    kind = rng.choice(["random", "common", "zero", "equal", "coprime", "fib"]) if mode == "mixed" else mode
    p, q = one(kind)
    lines.append(f"{p} {q}")
print("\n".join(lines))
