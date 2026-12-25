import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = A[2]
def is_prime(m):
    if m < 2:
        return False
    d = 2
    while d * d <= m:
        if m % d == 0:
            return False
        d += 1
    return True
def near(m):
    while not is_prime(m):
        m -= 1
    return m
def root(p):
    order = p - 1
    ps = [d for d in range(2, int(order ** 0.5) + 2) if order % d == 0]
    ps += [order // d for d in ps]
    ps = [d for d in set(ps) | {order} if d > 1 and is_prime(d)]
    g = 1
    while any(pow(g, order // q, p) == 1 for q in ps):
        g += 1
    return g
if kind in ("small", "gen", "sub", "miss", "chain", "zero"):
    p = near(rng.randint(2, top))
    k = rng.randint(0, min(6, p - 1))
    a = rng.randint(1, p - 1)
    if kind == "gen":
        a = root(p)
    if kind == "sub" and p > 2:
        a = pow(root(p), rng.choice([2, 3]), p) or 1
    x = rng.randint(1, p - 1)
    s = rng.sample(range(1, p), k)
    t = [rng.randint(1, p - 1) for _ in s]
    if kind == "chain" and k:
        t = [s[(i + 1) % k] * rng.choice([1, a]) % p for i in range(k)]
    T = rng.randint(0, 200)
    if kind == "zero":
        T = rng.choice([0, 1, 2])
    if kind == "miss":
        s = [v for v in s if v != x]
        t = t[:len(s)]
elif kind == "big":
    p = near(top)
    k = A[3]
    g = root(p)
    a = g
    if A[4] == 2:
        a = g * g % p
    elif A[4] > 2:
        a = pow(g, A[4], p)
    x = rng.randint(1, p - 1)
    s = []
    seen = set()
    while len(s) < k:
        v = rng.randint(1, p - 1)
        if v not in seen:
            seen.add(v)
            s.append(v)
    t = [rng.randint(1, p - 1) for _ in s]
    T = 10**18 - rng.randint(0, 1000)
elif kind == "loop":
    p = near(top)
    k = A[3]
    a = root(p)
    x = 1
    gap = (p - 2) // k
    s = [pow(a, (i + 1) * gap, p) for i in range(k)]
    t = [a * s[(i - 1) % k] % p for i in range(k)]
    T = 10**18 - rng.randint(0, 10**6)
print(p, a, x, T, len(s))
for u, v in zip(s, t):
    print(u, v)
