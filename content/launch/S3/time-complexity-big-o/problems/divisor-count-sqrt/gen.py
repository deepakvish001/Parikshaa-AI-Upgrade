# Args: seed mode. Prints one test (a single n).
# Modes: small (n in 1..10^4), mid (n in 1..10^9), big (n in 9*10^11..10^12),
# square (n = k*k, k in 10^5..10^6), smooth (a product of small primes, many divisors, at most 10^12),
# prime (a prime in 9*10^11..10^12: the loop must run all the way to the square root).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "big"
rng = random.Random(seed)
NMAX = 10 ** 12


def is_prime(n):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17):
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


if mode == "small":
    n = rng.randint(1, 10 ** 4)
elif mode == "mid":
    n = rng.randint(1, 10 ** 9)
elif mode == "square":
    k = rng.randint(10 ** 5, 10 ** 6)
    n = k * k
elif mode == "smooth":
    n = 1
    primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
    while True:
        p = rng.choice(primes[: rng.randint(3, len(primes))])
        if n * p > NMAX:
            break
        n *= p
elif mode == "prime":
    n = rng.randint(9 * 10 ** 11, NMAX)
    while not is_prime(n):
        n -= 1
else:
    n = rng.randint(9 * 10 ** 11, NMAX)
print(n)
