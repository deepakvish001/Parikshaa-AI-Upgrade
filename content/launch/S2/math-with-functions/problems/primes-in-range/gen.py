# Args: seed lo hi [mode]. Prints one test "l r" with lo <= l <= r <= hi.
# Modes: random (default), fromone (l = 1), primeend (r is a prime), squareend (r is the
#        square of a prime, so a strict i * i < n check counts it), single (l = r).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


l, r = sorted((rng.randint(lo, hi), rng.randint(lo, hi)))
if mode == "fromone":
    l = 1
elif mode == "primeend":
    r = rng.randint(max(lo, 2), hi)
    while r > lo and not is_prime(r):
        r -= 1
    l = rng.randint(lo, r)
elif mode == "squareend":
    p = rng.choice([q for q in range(2, int(hi ** 0.5) + 1) if is_prime(q) and q * q >= lo])
    r = p * p
    l = rng.randint(lo, r)
elif mode == "single":
    r = l
print(l, r)
