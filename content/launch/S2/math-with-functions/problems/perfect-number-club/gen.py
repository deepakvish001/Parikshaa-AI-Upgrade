# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), square (perfect squares in lo..hi), top (the t biggest numbers up to hi),
#        smooth (products of small primes: often ABUNDANT), mix (random numbers mixed with 1, the
#        perfect numbers and the powers of 4 that fit in lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
PERFECT = [6, 28, 496, 8128, 33550336, 8589869056]
special = [x for x in [1] + PERFECT + [4 ** k for k in range(1, 17)] if lo <= x <= hi]


def isqrt(x):
    r = int(x ** 0.5)
    while r * r > x:
        r -= 1
    while (r + 1) * (r + 1) <= x:
        r += 1
    return r


nums = []
for k in range(t):
    if mode == "square":
        a = isqrt(lo)
        if a * a < lo:
            a += 1
        r = rng.randint(a, isqrt(hi))
        nums.append(r * r)
    elif mode == "top":
        nums.append(hi - k)
    elif mode == "smooth":
        x = 1
        while True:
            p = rng.choice([2, 2, 2, 3, 3, 5, 7, 11])
            if x * p > hi:
                break
            x *= p
        nums.append(max(x, lo))
    elif mode == "mix" and special and rng.random() < 0.6:
        nums.append(rng.choice(special))
    else:
        nums.append(rng.randint(lo, hi))
print(t)
print("\n".join(map(str, nums)))
