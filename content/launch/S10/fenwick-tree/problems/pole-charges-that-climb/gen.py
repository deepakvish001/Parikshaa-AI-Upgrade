import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
top = 10**4 if kind in ("big", "long") else 4
for k in range(q):
    ask = k == q - 1 or rng.random() < (0.2 if kind == "long" else 0.45)
    if ask:
        if kind == "ends":
            i = rng.choice((1, n))
        elif kind == "long":
            i = rng.randint(max(1, n - n // 20), n)
        else:
            i = rng.randint(1, n)
        print(2, i)
        continue
    if kind == "long":
        l, r = rng.randint(1, 1 + n // 50), n - rng.randint(0, n // 50)
    elif kind == "points":
        l = r = rng.randint(1, n)
    elif kind == "ends":
        l, r = rng.choice(((1, n), (n, n), (1, 1)))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    a = top if kind in ("big", "long") else rng.randint(0, top)
    d = top if kind in ("big", "long") else 0 if kind == "flat" else rng.randint(0, top)
    print(1, l, r, a, d)
