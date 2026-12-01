# Args: seed t lo hi [mode]. Prints one test: t numbers n with lo <= n <= hi.
# Modes: random (default), twin (n and n + 2 are both prime), nearmiss (n is prime, n + 2 is not),
#        square (n + 2 or n is the square of a prime), mixed (half twin, half nearmiss).
import random
import sys


def is_prime(n):
    # Miller-Rabin with fixed bases: exact for every n below 3 * 10^24.
    if n < 2:
        return False
    small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
    for p in small:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in small:
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def find(rng, lo, hi, good):
    while True:
        x = rng.randint(lo, hi)
        while x <= hi:
            if good(x):
                return x
            x += 1


args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
twin = lambda x: is_prime(x) and is_prime(x + 2)
near = lambda x: is_prime(x) and not is_prime(x + 2)
out = [str(t)]
for k in range(t):
    if mode == "twin" or (mode == "mixed" and k % 2 == 0):
        n = find(rng, lo, hi, twin)
    elif mode == "nearmiss" or mode == "mixed":
        n = find(rng, lo, hi, near)
    elif mode == "square":
        while True:
            p = find(rng, 2, int((hi + 2) ** 0.5), is_prime)
            n = p * p - 2 if rng.random() < 0.5 else p * p
            if lo <= n <= hi:
                break
    else:
        n = rng.randint(lo, hi)
    out.append(str(n))
print("\n".join(out))
