# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), square (perfect squares in lo..hi), top (the t biggest numbers up to hi),
#        smooth (products of small primes, so many divisors), primesq (squares of primes).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def is_prime(x):
    if x < 2:
        return False
    i = 2
    while i * i <= x:
        if x % i == 0:
            return False
        i += 1
    return True


def isqrt(x):
    r = int(x ** 0.5)
    while r * r > x:
        r -= 1
    while (r + 1) * (r + 1) <= x:
        r += 1
    return r


def root_range():
    a = isqrt(lo)
    if a * a < lo:
        a += 1
    return a, isqrt(hi)


nums = []
for k in range(t):
    if mode == "square":
        a, b = root_range()
        r = rng.randint(a, b)
        nums.append(r * r)
    elif mode == "primesq":
        a, b = root_range()
        r = rng.randint(a, b)
        while not is_prime(r):
            r = r - 1 if r - 1 >= a else b
        nums.append(r * r)
    elif mode == "top":
        nums.append(hi - k)
    elif mode == "smooth":
        x = 1
        while True:
            p = rng.choice([2, 2, 2, 3, 3, 5, 7, 11, 13])
            if x * p > hi:
                break
            x *= p
        nums.append(max(x, lo))
    else:
        nums.append(rng.randint(lo, hi))
print(t)
print("\n".join(map(str, nums)))
