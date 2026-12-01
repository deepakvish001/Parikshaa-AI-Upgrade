# Args: seed t mode. Prints one test.
# Modes: random (n and B with random digit counts), small (n in 1..30, B in 1..10^6),
# tinyn (n in 1..70, B with random digit count: the 2^n and n! borders),
# exact (B = f(n) - 1, f(n) or f(n) + 1 for one of the six functions, n small enough for f(n) to be near 10^18),
# cube (n in 2^21..10^9, so n*n*n overflows 64 bits), bign (n in 9*10^8..10^9: n-step loops are far too slow).
import math
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
NMAX = 10 ** 9
BMAX = 10 ** 18


def digits_value(lo, hi, max_digits):
    d = rng.randint(1, max_digits)
    a = max(lo, 10 ** (d - 1))
    b = min(hi, 10 ** d - 1) if d < 19 else hi
    if a > b:
        a = b
    return rng.randint(a, b)


def any_b():
    return digits_value(1, BMAX, 19)


def one():
    if mode == "small":
        return rng.randint(1, 30), rng.randint(1, 10 ** 6)
    if mode == "tinyn":
        return rng.randint(1, 70), any_b()
    if mode == "cube":
        return rng.randint(2 ** 21, NMAX), any_b()
    if mode == "bign":
        return rng.randint(9 * 10 ** 8, NMAX), any_b()
    if mode == "exact":
        which = rng.randint(0, 5)
        if which == 0:
            n = rng.randint(1, NMAX)
            f = n
        elif which == 1:
            n = rng.randint(1, NMAX)
            f = n * n.bit_length()
        elif which == 2:
            n = rng.randint(1, NMAX)
            f = n * n
        elif which == 3:
            n = rng.randint(1, 10 ** 6)
            f = n ** 3
        elif which == 4:
            n = rng.randint(1, 59)
            f = 2 ** n
        else:
            n = rng.randint(1, 19)
            f = math.factorial(n)
        b = f + rng.randint(-1, 1)
        return n, min(max(b, 1), BMAX)
    return digits_value(1, NMAX, 10), any_b()


qs = [one() for _ in range(t)]
print(len(qs))
print("\n".join(f"{n} {b}" for n, b in qs))
