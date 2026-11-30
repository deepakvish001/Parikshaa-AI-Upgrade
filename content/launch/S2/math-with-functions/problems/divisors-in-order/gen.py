# Args: seed t lo hi [mode]. Prints one test: t, then t numbers n in lo..hi, one per line.
# Modes: random (default), square (perfect squares), prime (primes), many (numbers with
#        many divisors), mix (one of each kind in turn).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MANY = [5040, 55440, 720720, 831600, 997920, 1441440, 4324320, 21621600, 73513440,
        367567200, 1102701600, 6983776800, 8821612800]


def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def isqrt(n):
    r = int(n ** 0.5)
    while r * r > n:
        r -= 1
    while (r + 1) * (r + 1) <= n:
        r += 1
    return r


def one(kind):
    if kind == "square":
        k_lo = isqrt(lo - 1) + 1 if lo > 1 else 1
        k = rng.randint(k_lo, isqrt(hi))
        return k * k
    if kind == "prime":
        n = rng.randint(max(lo, 2), hi)
        while n > max(lo, 2) and not is_prime(n):
            n -= 1
        return n
    if kind == "many":
        good = [m for m in MANY if lo <= m <= hi]
        if good:
            return rng.choice(good)
        # no listed number in range: take the biggest multiple of 720 inside it
        return max(lo, hi - hi % 720) if hi >= 720 else rng.randint(lo, hi)
    return rng.randint(lo, hi)


kinds = ["random", "square", "prime", "many"]
lines = [str(t)]
for j in range(t):
    lines.append(str(one(kinds[j % 4] if mode == "mix" else mode)))
print("\n".join(lines))
