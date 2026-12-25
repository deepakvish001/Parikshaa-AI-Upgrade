import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, q, smax, xmax, kind, cancel = A[1:8]
if kind == "tight":
    stock = [rng.choice([0, 0, 1, smax]) for _ in range(m)]
elif kind == "full":
    stock = [smax] * m
else:
    stock = [rng.randint(0, smax) for _ in range(m)]
a, b = [], []
for i in range(n):
    if kind == "short":
        l = rng.randint(1, m)
        r = min(m, l + rng.randint(0, 2))
    elif kind == "point":
        l = r = rng.randint(1, m)
    elif kind == "stairs":
        l = min(m, 1 + i * m // n)
        r = min(m, l + 1)
    elif kind == "wide":
        l, r = 1 + rng.randint(0, min(m - 1, 2)), m
    else:
        l, r = sorted([rng.randint(1, m), rng.randint(1, m)])
    a.append(l)
    b.append(r)
a.sort()
b.sort()
print(m, n, q)
print(*stock)
for l, r in zip(a, b):
    print(l, r)
alive = []
for e in range(1, q + 1):
    if alive and rng.randint(1, 100) <= cancel:
        j = rng.randrange(len(alive))
        alive[j], alive[-1] = alive[-1], alive[j]
        print(2, alive.pop())
    else:
        i = rng.randint(1, n)
        if kind == "stairs" and rng.randint(1, 3) == 1:
            i = (n + 1) // 2
        print(1, i, xmax if kind == "full" else rng.randint(1, xmax))
        alive.append(e)
