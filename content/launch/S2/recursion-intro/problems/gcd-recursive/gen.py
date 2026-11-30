# Args: seed t lo hi [mode]. Prints one test: t, then t pairs "a b" with values in lo..hi (never both 0).
# Modes: random (default), common (a = g * x, b = g * y for a hidden g, so the gcd is big),
#        fib (two neighbouring Fibonacci numbers below hi, the deepest Euclid chains, in random order),
#        zero (one of the two numbers is 0), mixed (a mix of all of these).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
fib = [1, 1]
while fib[-1] + fib[-2] <= hi:
    fib.append(fib[-1] + fib[-2])
fib_pairs = [(fib[k + 1], fib[k]) for k in range(len(fib) - 1) if fib[k] >= max(lo, 1)]


def pick(m):
    if m == "common":
        g = rng.randint(max(1, lo), max(1, hi // 1000))
        x, y = rng.randint(1, hi // g), rng.randint(1, hi // g)
        return g * x, g * y
    if m == "fib":
        a, b = rng.choice(fib_pairs[-10:] if hi > 10 ** 6 else fib_pairs)
        return (a, b) if rng.random() < 0.5 else (b, a)
    if m == "zero":
        v = rng.randint(max(lo, 1), hi)
        return (v, 0) if rng.random() < 0.5 else (0, v)
    while True:
        a, b = rng.randint(lo, hi), rng.randint(lo, hi)
        if a or b:
            return a, b


lines = [str(t)]
for _ in range(t):
    m = rng.choice(["random", "common", "fib", "zero"]) if mode == "mixed" else mode
    a, b = pick(m)
    lines.append(f"{a} {b}")
print("\n".join(lines))
