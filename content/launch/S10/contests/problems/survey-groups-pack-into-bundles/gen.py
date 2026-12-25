import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**18
small_primes = [2, 3, 5, 7]
rows = []
t = rng.randint(1, 5) if kind in ("tiny", "powers", "twos", "bigger_p", "full") else 50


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
    while not is_prime(x):
        x -= 1
    return x


big_primes = [999999937, 999999929, 998244353]
for _ in range(t):
    e = rng.randint(1, 3)
    if kind == "tiny":
        n = rng.randint(1, 60)
        K = rng.randint(0, n)
        p = rng.choice(small_primes)
    elif kind == "twos":
        n = rng.randint(50, 600)
        K = rng.randint(0, n)
        p = 2
        e = rng.randint(1, 8)
    elif kind == "powers":
        p = rng.choice(small_primes)
        n = p ** rng.randint(2, 5) + rng.choice([-1, 0, 1])
        K = rng.choice([n, n - 1, n // 2, rng.randint(0, n)])
        e = rng.randint(1, 5)
    elif kind == "bigger_p":
        p = rng.choice([11, 13, 31, 97])
        n = rng.randint(p, 2000)
        K = rng.randint(0, n)
        e = rng.randint(1, 2)
    elif kind == "full":
        p = rng.choice(small_primes)
        n = rng.randint(100, 1500)
        K = n
    elif kind == "random":
        p = rng.choice(small_primes + [101, 65537])
        n = rng.randint(top // 2, top)
        K = rng.randint(0, n)
        e = rng.randint(1, 12)
    elif kind == "deep2":
        p = 2
        n = 2 ** 59 + rng.choice([0, 1, 2 ** 30, 2 ** 58])
        K = rng.choice([n, n - 1, n // 3])
        e = rng.randint(20, 59)
    elif kind == "largep":
        p = rng.choice(big_primes)
        n = top - rng.randint(0, 10**9)
        K = rng.choice([n, rng.randint(0, n), n - 1])
        e = rng.randint(1, 2)
    elif kind == "square":
        p = rng.choice(big_primes)
        n = p * p + rng.choice([-1, 0, 1, -p, rng.randint(-10**6, 10**6)])
        K = rng.choice([n, n // 2, p, p - 1, p * rng.randint(1, p - 1)])
        e = rng.randint(1, 2)
    elif kind == "allnines":
        p = rng.choice([2, 3, 5, 7])
        d = 1
        while p ** (d + 1) <= top:
            d += 1
        n = p ** d - rng.choice([0, 1])
        K = rng.choice([n, n - 1, n // 2, n - p ** (d // 2)])
        e = rng.randint(1, d - 1)
    elif kind == "midp":
        p = prime_below(rng.randint(10**5, 10**6))
        n = top - rng.randint(0, 10**12)
        K = rng.randint(n // 2, n)
        e = rng.randint(1, 3)
    else:
        p = 3
        n = top - rng.randint(0, 100)
        K = n - rng.randint(0, 100)
        e = rng.randint(1, 36)
    rows.append((n, K, p, e))
print(len(rows))
for row in rows:
    print(*row)
