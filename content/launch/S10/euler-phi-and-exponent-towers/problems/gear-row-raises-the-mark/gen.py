import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, q, kind = A[1], A[2], A[3], A[4]
def primes_of(v):
    out, d = [], 2
    while d * d <= v:
        if v % d == 0:
            out.append(d)
            while v % d == 0:
                v //= d
        d += 1
    if v > 1:
        out.append(v)
    return out or [1]
ps = primes_of(m)
def gear():
    if kind == "ones":
        return rng.choice((1,) * 30 + (2, 3))
    if kind == "small":
        return rng.choice((0, 1, 1, 2, 2, 3))
    if kind == "nozero":
        return rng.randint(1, 4)
    if kind == "huge" or kind == "long":
        return rng.randint(10**9 - 10**6, 10**9)
    return rng.randint(0, 20)
def mark():
    if kind in ("ones", "small", "nozero") or rng.random() < 0.5:
        p = rng.choice(ps)
        return p * rng.randint(1, 3) % m
    return rng.randint(0, m - 1)
print(m, n, q)
print(*[gear() for _ in range(n)])
for i in range(q):
    if kind != "long" and rng.random() < 0.35:
        print(1, rng.randint(1, n), gear())
        continue
    if kind in ("long", "huge"):
        l, r = rng.randint(1, min(n, 5)), n - rng.randint(0, min(n - 1, 5))
        l = min(l, r)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, min(n, l + rng.choice((0, 1, 3, 8, n))))
    print(2, l, r, mark())
