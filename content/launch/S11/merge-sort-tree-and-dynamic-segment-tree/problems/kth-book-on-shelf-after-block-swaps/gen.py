import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
out = []
have = 0
for t in range(q):
    ask = t == q - 1 or rng.random() < 0.45
    if kind == "comb":
        ask = t >= q // 2
    if kind == "comb" and not ask:
        x = 2 * rng.randint(1, max(1, n // 2 - 1))
        print(1, x, x if rng.random() < 0.7 else x + 1 if x < n else x)
        continue
    if ask:
        if kind == "comb":
            k = rng.randint(max(1, n - 40000), n)
        else:
            r = rng.random()
            k = 1 if r < 0.1 else n if r < 0.2 else rng.randint(1, n) if r < 0.85 else rng.randint(1, max(1, n // 3))
            if kind == "over" and r > 0.9:
                k = 10**9
        print(2, min(max(k, 1), 10**9))
        continue
    if kind in ("whole", "over") and rng.random() < 0.5:
        l, r = 1, n
    elif kind == "nest":
        a = rng.randint(0, min((n - 1) // 2, q))
        l, r = 1 + a, n - a
    elif kind == "point":
        l = r = rng.randint(1, n)
    elif kind == "same":
        l, r = max(1, n // 4), max(1, 3 * n // 4)
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    print(1, l, r)
