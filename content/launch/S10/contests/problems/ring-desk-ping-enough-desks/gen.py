import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
many = [963761198400, 735134400000, 978217616400, 200560490130, 2 * 3 * 5 * 7 * 11 * 13 * 17 * 19 * 23 * 29 * 31]
primes = [999999999989, 999999999961, 500000000023]
top = 10**12
big = 10**18
rows = []
t = rng.randint(1, 4) if kind in ("tiny", "composite", "huge_k", "edge_m") else 10
for _ in range(t):
    if kind == "tiny":
        n = rng.randint(1, 30)
        K = rng.randint(1, 90)
        m = rng.randint(1, n)
    elif kind == "composite":
        n = rng.choice([12, 24, 36, 60, 72, 90, 120, 180, 210, 360])
        K = rng.randint(1, 1000)
        d = rng.choice([x for x in range(1, n + 1) if n % x == 0])
        m = max(1, min(n, d + rng.choice([-1, 0, 1])))
    elif kind == "huge_k":
        n = rng.randint(2, 60)
        K = rng.randint(1000, 4000)
        m = rng.randint(1, n)
    elif kind == "edge_m":
        n = rng.randint(1, 500)
        K = rng.choice([n - 1, n, n + 1, 2 * n, 1]) or 1
        m = rng.choice([1, n, max(1, n // 2), min(n, n // 2 + 1)])
    elif kind == "random":
        n = rng.randint(top // 2, top)
        K = rng.randint(1, big)
        m = rng.randint(1, max(1, n // rng.choice([1, 100, 10**6])))
    elif kind == "top":
        n, K, m = top, big - rng.randint(0, 3), 1
    elif kind == "top_coprime":
        n, K, m = top, big - rng.randint(0, 3), top
    elif kind == "many":
        n = rng.choice(many)
        K = big - rng.randint(0, 1000)
        m = rng.choice([1, 2, rng.randint(1, 1000)])
    elif kind == "prime":
        n = rng.choice(primes)
        K = big - rng.randint(0, 1000)
        m = rng.choice([1, 2, n])
    elif kind == "square":
        p = rng.choice([999983, 999979, 999961])
        n = p * rng.choice([p, 999959])
        K = big - rng.randint(0, 1000)
        m = rng.choice([1, p, p + 1, n])
    elif kind == "twice_prime":
        n = 2 * rng.choice([499999999979, 499999999943])
        K = big - rng.randint(0, 1000)
        m = rng.choice([1, 2, 3, n // 2, n])
    else:
        n = 2 ** 39
        K = big - rng.randint(0, 1000)
        m = rng.choice([1, 2, 2 ** 20, n])
    rows.append((n, K, m))
print(len(rows))
for row in rows:
    print(*row)
