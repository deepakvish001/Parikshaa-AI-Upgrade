import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, k, kind = A[1], A[2], A[3]


def prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


p = size
while not prime(p):
    p -= 1


def generator():
    rest, factors, d = p - 1, [], 2
    while d * d <= rest:
        if rest % d == 0:
            factors.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        factors.append(rest)
    g = 2
    while any(pow(g, (p - 1) // f, p) == 1 for f in factors):
        g += 1
    return g


if kind == "ones":
    a = [1] * k
    b = rng.randint(2, p - 1)
elif kind == "same":
    x = rng.randint(1, p - 1)
    a = [x] * k
    b = pow(x, rng.randint(0, 3 * p), p)
elif kind == "flip":
    a = [rng.choice([1, p - 1]) for _ in range(k)]
    b = rng.choice([1, p - 1])
elif kind == "far":
    g = generator()
    q0 = p - 2 - rng.randint(0, 3)
    b = pow(g, q0, p)
    before = [1]
    for _ in range(1, k):
        q = p - 2 - rng.randint(0, 5000)
        before.append(b * pow(g, (p - 1 - q) % (p - 1), p) % p)
    before.append(g)
    a = [before[i + 1] * pow(before[i], p - 2, p) % p for i in range(k)]
elif kind == "never":
    g = generator()
    b = pow(g, 2 * rng.randrange((p - 1) // 2) + 1, p)
    a = [pow(rng.randint(1, p - 1), 2, p) for _ in range(k)]
elif kind == "hit":
    a = [rng.randint(1, p - 1) for _ in range(k)]
    now = 1
    for t in range(rng.randint(0, 3 * k)):
        now = now * a[t % k] % p
    b = now
elif kind == "one":
    a = [rng.randint(1, p - 1) for _ in range(k)]
    b = 1
else:
    a = [rng.randint(1, p - 1) for _ in range(k)]
    b = rng.randint(1, p - 1)
print(p, k, b)
print(*a)
