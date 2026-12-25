import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def isprime(v):
    return v > 1 and all(v % d for d in range(2, int(v**0.5) + 1))
def element(p, d):
    qs, m, q = [], d, 2
    while q * q <= m:
        if m % q == 0:
            qs.append(q)
            while m % q == 0:
                m //= q
        q += 1
    if m > 1:
        qs.append(m)
    while True:
        e = pow(rng.randrange(2, p), (p - 1) // d, p)
        if all(pow(e, d // q, p) != 1 for q in qs):
            return e
def orbit(p, a, b, x, t):
    if a == 1:
        return (x + b * t) % p
    f = b * pow((1 - a) % p, -1, p) % p
    return (pow(a, t, p) * (x - f) + f) % p
if kind.startswith("big"):
    T = 10**18 - rng.randrange(1000)
    if kind == "bigprim":
        p = rng.choice([1000000007, 998244353, 999999937])
        d = p - 1
    elif kind == "bighalf":
        p, d = 1000000007, 500000003
    elif kind == "bigsmall":
        p = 998244353
        d = rng.choice([2**23, 2**10, 119 * 2**12, 7 * 17, 2])
    else:
        p, d = rng.choice([1000000007, 998244353]), None
    if d is not None:
        a = 1
        while a in (0, 1):
            a = element(p, d)
    else:
        a = 1 if kind == "bigone" else 0
    b, x = rng.randrange(1, p), rng.randrange(p)
    if kind == "bigfix":
        a = rng.randrange(2, p)
        x = b * pow((1 - a) % p, -1, p) % p
    k = 1000
    marks = set()
    share = rng.choice([0.0, 0.5, 1.0])
    if kind in ("bigzero", "bigfix"):
        marks |= {x, b}
    while len(marks) < k:
        if a > 1 and kind != "bigfix" and rng.random() < share:
            marks.add(orbit(p, a, b, x, rng.randrange(d)))
        else:
            marks.add(rng.randrange(p))
    if rng.random() < 0.3:
        T = rng.randrange(1, 2 * 10**9)
else:
    p = rng.choice([v for v in range(2, 40) if isprime(v)])
    if kind == "tiny":
        p = rng.choice([2, 3, 5])
    a, b, x = rng.randrange(p), rng.randrange(p), rng.randrange(p)
    if kind == "a0":
        a = 0
    if kind == "a1":
        a = 1
    if kind == "b0":
        b = 0
    if kind == "low":
        p = rng.choice([13, 31, 37])
        a = element(p, rng.choice([2, 3]))
    if kind == "fixed" and p > 2:
        a = rng.randrange(2, p)
        x = b * pow((1 - a) % p, -1, p) % p
    T = rng.randrange(1, 12) if kind == "short" else rng.randrange(1, 300)
    if kind == "long":
        T = rng.randrange(1000, 100000)
    k = p if kind == "all" else rng.randrange(1, min(p, 8) + 1)
    marks = set(rng.sample(range(p), k))
marks = list(marks)
rng.shuffle(marks)
print(p, a, b, x, T)
print(len(marks))
print(*marks)
