# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), coprime (gcd is 1), common (both share a factor g >= 2, neither divides the other
#        when possible), fib (two neighbouring Fibonacci numbers: the slowest case for Euclid),
#        consec (a and a + 1).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def gcd_of(a, b):
    while b:
        a, b = b, a % b
    return a


fibs = [1, 2]
while fibs[-1] + fibs[-2] <= hi:
    fibs.append(fibs[-1] + fibs[-2])
fibs = [f for f in fibs if f >= lo]

lines = [str(t)]
for _ in range(t):
    if mode == "coprime":
        while True:
            a, b = rng.randint(lo, hi), rng.randint(lo, hi)
            if gcd_of(a, b) == 1:
                break
    elif mode == "common":
        for _ in range(100):
            g = rng.choice([2, 3, 5, 7, rng.randint(2, 1000), rng.randint(2, max(2, hi // 1000))])
            x, y = rng.randint(max(1, lo // g), max(1, hi // g)), rng.randint(max(1, lo // g), max(1, hi // g))
            a, b = g * x, g * y
            if lo <= a <= hi and lo <= b <= hi and a % b != 0 and b % a != 0:
                break
    elif mode == "fib" and len(fibs) >= 2:
        k = rng.randint(0, len(fibs) - 2)
        a, b = fibs[k + 1], fibs[k]
        if rng.random() < 0.5:
            a, b = b, a
    elif mode == "consec":
        a = rng.randint(lo, hi - 1)
        b = a + 1
        if rng.random() < 0.5:
            a, b = b, a
    else:
        a, b = rng.randint(lo, hi), rng.randint(lo, hi)
    lines.append(f"{a} {b}")
print("\n".join(lines))
