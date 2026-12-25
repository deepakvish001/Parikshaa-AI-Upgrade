import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, b, kind = A[1], A[2], A[3], A[4]
full = (1 << b) - 1
def one():
    return 1 << rng.randrange(b)
def box():
    if kind == "single":
        return one()
    if kind == "sparse":
        return one() if rng.random() < 0.4 else 0
    if kind == "rich":
        return rng.randint(0, full) | rng.randint(0, full)
    if kind == "rare":
        if b > 1 and rng.random() < 0.02:
            return 1 << (b - 1)
        return 1 << rng.randrange(max(1, b - 1))
    if kind == "two":
        return rng.choice([full >> 1, full ^ (full >> 1), 0, 0, 0])
    return rng.choice([0, one(), one() | one(), one()])
d = [box() for _ in range(n)]
if kind == "ends":
    d = [full >> 1 if b > 1 else 0 for _ in range(n)]
    d[0] = d[n - 1] = 1 << (b - 1)
if kind == "cycle":
    d = [1 << (i % b) for i in range(n)]
print(n, q, b)
print(*d)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        x = rng.choice(d) if kind in ("ends", "cycle") or rng.random() < 0.5 else box()
        print(1, rng.randint(1, n), x)
        continue
    if n > 100 and j % 2 == 0:
        l, r = rng.randint(1, n // 100), rng.randint(n - n // 100, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n if rng.random() < 0.6 else min(n, l + b + 2))
    print(2, l, r)
