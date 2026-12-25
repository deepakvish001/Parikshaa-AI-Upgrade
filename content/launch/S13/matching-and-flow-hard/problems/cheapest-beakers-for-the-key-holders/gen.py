import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, k, smax, qmax, pmax, kind = A[1:7]
stock = [rng.randint(0, smax) for _ in range(m)]
price = [rng.randint(1, pmax) for _ in range(m)]
if kind == "gaps":
    stock = [rng.choice([0, 0, smax]) for _ in range(m)]
if kind == "max":
    stock = [0] * m
    price = [pmax] * m
if kind == "sameprice":
    price = [pmax] * m
print(m, k)
print(*stock)
print(*price)
for i in range(k):
    if kind in ("few", "gaps"):
        chosen = set(rng.sample(range(m), min(m, rng.randint(1, 2))))
    elif kind == "single":
        chosen = {rng.randrange(m)}
    elif kind == "chain":
        a = rng.randrange(m)
        chosen = {a, min(m - 1, a + 1)}
    elif kind == "nested":
        chosen = set(range(rng.randint(1, m)))
    elif kind == "many":
        chosen = set(range(m)) - {rng.randrange(m)} or {0}
    else:
        chosen = {j for j in range(m) if rng.randint(0, 1)} or {rng.randrange(m)}
    q = qmax if kind == "max" else rng.randint(1, qmax)
    print("".join("1" if j in chosen else "0" for j in range(m)), q)
