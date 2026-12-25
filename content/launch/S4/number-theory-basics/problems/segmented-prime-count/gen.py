# Args: seed t lo hi len mode. Prints one test: "t", then t lines "L R" with lo <= L <= R <= hi.
# Modes:
#   fixed    - every window has exactly len numbers (R - L + 1 = len), placed at random in lo..hi
#   rand     - every window has a random length 1..len
#   primeend - like rand, but R is moved down to the nearest prime, so R itself must be counted
#   low      - every window starts at L = lo (use lo = 1 or a small lo, so small primes sit inside)
#   square   - every window is short and contains p * p for a large prime p <= sqrt(hi)
#   grow     - the first window is near 1, all later ones have len numbers near hi (the base
#              primes must cover the largest R, not the first one)
import random
import sys
from math import isqrt

args = sys.stdin.readline().split()
seed, t, lo, hi, ln = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def is_prime(x):
    # Deterministic Miller-Rabin for x < 3.3 * 10^24.
    if x < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if x % p == 0:
            return x == p
    d, s = x - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        y = pow(a, d, x)
        if y in (1, x - 1):
            continue
        for _ in range(s - 1):
            y = y * y % x
            if y == x - 1:
                break
        else:
            return False
    return True


out = []
for i in range(t):
    if mode == "grow":
        size = rng.randint(1, 100) if i == 0 else min(ln, hi - lo + 1)
        L = rng.randint(1, 100) if i == 0 else rng.randint(max(lo, hi - 10 * ln), hi - size + 1)
        R = L + size - 1
    elif mode == "fixed":
        size = min(ln, hi - lo + 1)
        L = rng.randint(lo, hi - size + 1)
        R = L + size - 1
    elif mode == "low":
        L = lo
        R = min(hi, lo + rng.randint(1, ln) - 1)
    elif mode == "square":
        top = isqrt(hi)
        low = max(2, isqrt(lo - 1) + 1)  # the smallest p with p * p >= lo
        p = top - rng.randint(0, max(0, min(top - low, 2000)))
        while p > low and not is_prime(p):
            p -= 1
        while not is_prime(p):
            p += 1
        c = p * p
        L = max(lo, c - rng.randint(0, ln // 2))
        R = min(hi, c + rng.randint(0, ln // 2))
    else:
        size = rng.randint(1, min(ln, hi - lo + 1))
        L = rng.randint(lo, hi - size + 1)
        R = L + size - 1
        if mode == "primeend":
            r = R
            while r >= L and not is_prime(r):
                r -= 1
            if r >= L:
                R = r
    out.append(f"{L} {R}")
print(t)
print("\n".join(out))
