import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
LIMIT = 10**15


def prime(x):
    return x > 1 and all(x % d for d in range(2, int(x**0.5) + 1))


def near(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if prime(x):
            return x


small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]


def product(pool, parts, squares=False):
    x = 1
    for _ in range(parts):
        p = rng.choice(pool)
        if squares and rng.random() < 0.4:
            p = p * p
        if x * p <= LIMIT:
            x *= p
    return x


if kind == "ones":
    a = [1] * n
elif kind == "tiny":
    a = arr(n, 1, 30)
elif kind == "small":
    a = [product(small[:4], rng.randint(1, 5), True) for _ in range(n)]
elif kind == "squares":
    a = [rng.choice([1, 4, 9, 36, 49, 2, 8]) for _ in range(n)]
elif kind == "big-shared":
    pool = [near(10**6, 2 * 10**6) for _ in range(4)] + [2, 3]
    a = [product(pool, 2, True) for _ in range(n)]
elif kind == "huge-pairs":
    pool = [near(2 * 10**7, 3 * 10**7) for _ in range(max(3, n // 3))]
    a = [rng.choice(pool) * rng.choice(pool) for _ in range(n)]
elif kind == "prime-square":
    pool = [near(10**7, 3 * 10**7) for _ in range(3)]
    a = [rng.choice(pool) ** 2 if rng.random() < 0.5 else rng.choice(pool) for _ in range(n)]
elif kind == "many":
    a = []
    for _ in range(n):
        x = 1
        for p in rng.sample(small, len(small)):
            if x * p <= LIMIT:
                x *= p
        a.append(x)
elif kind == "wide":
    pool = [p for p in range(2, 4000) if prime(p)]
    a = [product(pool, 8) for _ in range(n)]
elif kind == "random":
    a = arr(n, 1, LIMIT)
elif kind == "same":
    a = [near(2 * 10**7, 3 * 10**7) * near(2 * 10**7, 3 * 10**7)] * n
elif kind == "semiprimes":
    a = [near(3 * 10**7, 31 * 10**6) * near(3 * 10**7, 31 * 10**6) for _ in range(n)]
elif kind == "triangle":
    a = []
    while len(a) < n:
        p, q, r = [near(10**7, 3 * 10**7) for _ in range(3)]
        a += [p * q, q * r, p * r]
    a = a[:n]
    rng.shuffle(a)
print(n)
print(*a)
