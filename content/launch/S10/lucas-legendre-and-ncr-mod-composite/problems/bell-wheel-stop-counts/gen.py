import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
T = 10**18
def is_prime(x):
    return x >= 2 and all(x % d for d in range(2, int(x ** 0.5) + 1))
primes = [x for x in range(2, 501) if is_prime(x)]
if kind == "small":
    p = rng.choice([2, 3, 5, 7])
    n = rng.randint(0, 150)
elif kind == "mid":
    p = rng.choice(primes[4:20])
    n = rng.randint(0, 400)
elif kind == "powers":
    p = rng.choice([2, 3, 5, 7])
    n = max(0, p ** rng.randint(1, 3) + rng.randint(-2, 2))
elif kind == "large":
    p = rng.choice(primes)
    n = rng.randint(T // 10, T)
elif kind == "dense":
    p = rng.choice([499, 491, 487, 479])
    q = p ** 6
    n = min(T, q * (T // q - rng.randint(0, 3)) + q - 1 - rng.randint(0, 3))
elif kind == "ones":
    p = rng.choice([2, 3])
    q = p
    while q * p <= T:
        q *= p
    n = q - 1 - rng.randint(0, 2)
else:
    p = rng.choice([101, 251, 499])
    n = sum(rng.randint(p // 2, p - 1) * p ** i for i in range(6))
    n = min(n, T)
print(n, p)
