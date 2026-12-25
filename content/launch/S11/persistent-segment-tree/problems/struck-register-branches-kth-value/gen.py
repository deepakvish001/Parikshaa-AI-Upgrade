import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, kind = A[1], A[2], A[3]
print(q)
size = [0]
for o in range(q):
    made = len(size)
    v = rng.randrange(made)
    roll = rng.random()
    t = 1 if roll < 0.5 else 2 if roll < 0.62 else 3
    if kind == "long" or kind == "fork":
        if o < q // 2:
            t, v = 1, made - 1
        else:
            t = 3
            v = q // 2 - rng.randint(0, 3)
            if kind == "fork" and o % 3 == 0:
                t, v = 1, rng.randint(q // 4, q // 2)
            elif kind == "fork":
                v = rng.randint(max(0, made - 30), made - 1)
    elif kind == "deep":
        t = 1 if roll < 0.55 else 2 if roll < 0.6 else 3
        v = rng.randint(max(0, made - 4), made - 1)
    elif kind == "cuts":
        t = 1 if roll < 0.4 else 2 if roll < 0.7 else 3
    n = size[v]
    if t == 3 and n == 0:
        t = 1
    if t == 1:
        print(1, v, rng.randint(1, top))
        size.append(n + 1)
    elif t == 2:
        s = rng.choice([0, n, rng.randint(0, n), min(n, 1), rng.randint(0, min(n, 3))])
        print(2, v, s)
        size.append(n - s)
    else:
        i, j = sorted((rng.randint(1, n), rng.randint(1, n)))
        if kind in ("long", "fork") or rng.random() < 0.2:
            i, j = rng.randint(1, min(n, 3)), n - rng.randint(0, min(2, max(0, n - 3)))
        print(3, v, i, j, rng.choice([1, j - i + 1, rng.randint(1, j - i + 1)]))
