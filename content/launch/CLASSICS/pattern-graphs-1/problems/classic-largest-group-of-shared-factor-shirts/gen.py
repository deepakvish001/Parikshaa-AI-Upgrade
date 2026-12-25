import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, hi = A[1], A[2], A[3]
small = [p for p in range(2, 1000) if all(p % q for q in range(2, int(p ** 0.5) + 1))]


def is_prime(x):
    return x > 1 and all(x % q for q in range(2, int(x ** 0.5) + 1))


def big_primes(k, lo, top):
    out = []
    x = top
    while x >= lo and len(out) < k:
        if is_prime(x):
            out.append(x)
        x -= 1
    return out


if kind == "random":
    a = [rng.randint(1, hi) for _ in range(n)]
elif kind == "composite":
    a = [rng.choice([1, 4, 6, 9, 10, 15, 21, 25, 35, 49, 77, 7, 11, 13]) for _ in range(n)]
elif kind == "ones":
    a = [1 if rng.random() < 0.7 else rng.choice([2, 3, 5]) for _ in range(n)]
elif kind == "repeats":
    pool = [rng.randint(2, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "primes":
    ps = big_primes(min(n, 2000), 2, 10**6)
    a = [ps[i % len(ps)] for i in range(n)] if n > 2000 else rng.sample([p for p in small], min(n, len(small)))
    n = len(a)
elif kind == "twice":
    ps = big_primes(3000, 1000, 500000)
    a = [2 * rng.choice(ps) if rng.random() < 0.5 else rng.choice(ps) for _ in range(n)]
elif kind == "chain":
    k = min(len(small) - 1, max(1, n))
    a = [small[i % k] * small[i % k + 1] for i in range(n)]
    rng.shuffle(a)
elif kind == "bridge":
    half = (n - 1) // 2
    left = [rng.choice([2, 4, 8, 16, 32]) for _ in range(half)]
    right = [rng.choice([3, 9, 27, 81]) for _ in range(n - 1 - half)]
    a = left + right + [6]
elif kind == "late":
    ps = small[:max(2, min(len(small), n // 2))]
    a = (ps + [ps[i] * ps[i + 1] for i in range(len(ps) - 1)])[:n]
    a += [rng.choice(a) for _ in range(n - len(a))]
print(n)
print(*a)
