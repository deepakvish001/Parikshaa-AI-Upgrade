import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, n, q, kind = A[1], A[2], A[3], A[4]
top = 9
if kind in ("big", "ones", "full", "chain"):
    top = 10**9
stock = [rng.randint(0, top) for _ in range(k)]
full = (1 << k) - 1
buyers = []
for i in range(n):
    if kind == "single":
        mask = 1 << rng.randrange(k)
    elif kind == "full":
        mask = full
    elif kind == "chain":
        a = i % k
        mask = (1 << a) | (1 << min(k - 1, a + 1))
    elif kind == "sparse":
        mask = (1 << rng.randrange(k)) | (1 << rng.randrange(k))
    else:
        mask = rng.randint(1, full)
    need = rng.randint(1, max(1, top))
    if kind == "big":
        stock = [10**9] * k
        need = 10**9
    if kind == "tight":
        need = rng.randint(1, 3)
    if kind == "chain":
        need = 10**9 // max(1, n // k)
    buyers.append((mask, max(1, need)))
if kind == "chain":
    stock = [10**9] * k
    stock[rng.randrange(k)] = 0
print(k, n, q)
print(*stock)
for mask, need in buyers:
    print(mask, need)
for j in range(q):
    g = rng.randrange(k)
    v = rng.choice([0, rng.randint(0, top), top])
    if kind == "big":
        v = rng.choice([0, 10**9, rng.randint(0, 10**9)])
    print(g, v)
