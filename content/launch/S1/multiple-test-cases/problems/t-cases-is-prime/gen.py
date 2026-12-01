# Args: seed t lo hi mode. Prints t, then t numbers n (lo..hi), one per line.
# mode 0: n random in lo..hi. mode 1: mostly primes just below a random point (slow cases).
# mode 2: squares of primes and products of 2 close primes (they look prime to a careless test).
# mode 3: a mix of all, with some 1s and 2s.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi, mode = (int(x) for x in args[:5])
rng = random.Random(seed)


def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


def prime_below(x):
    while x >= lo and not is_prime(x):
        x -= 1
    return x if x >= lo else rng.randint(lo, hi)


def tricky():
    r = int(hi ** 0.5)
    p = prime_below(rng.randint(2, max(2, r)))
    if p < 2:
        return rng.randint(lo, hi)
    q = p
    while q * q <= hi and rng.random() < 0.5:
        q += 1
        while not is_prime(q):
            q += 1
    v = p * q if p * q <= hi else p * p
    return v if lo <= v <= hi else rng.randint(lo, hi)


vals = []
for _ in range(t):
    m = mode if mode != 3 else rng.choice([0, 0, 1, 2, 4])
    if m == 0:
        vals.append(rng.randint(lo, hi))
    elif m == 1:
        vals.append(prime_below(rng.randint(lo, hi)) if rng.random() < 0.9 else rng.randint(lo, hi))
    elif m == 2:
        vals.append(tricky())
    else:
        vals.append(rng.choice([max(lo, 1), max(lo, min(hi, 2))]))
print(t)
for v in vals:
    print(v)
