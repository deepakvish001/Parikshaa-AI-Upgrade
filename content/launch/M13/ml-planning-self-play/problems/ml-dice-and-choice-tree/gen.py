import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, shape, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    par = [-1]
    for i in range(1, m):
        if shape == "path":
            par.append(i - 1 if rng.random() < 0.95 or i < 3 else i - 2)
        elif shape == "wide":
            par.append(rng.randrange(max(1, min(i, m // 20 + 1))))
        else:
            par.append(rng.randrange(max(0, i - 6), i) if rng.random() < 0.5 else rng.randrange(i))
    kids = [[] for _ in range(m)]
    for i in range(1, m):
        kids[par[i]].append(i)
    kinds, weight = [], [rng.randint(0, 100) for _ in range(m)]
    for i in range(m):
        k = 0 if not kids[i] else 3 if kind == "dice" and i else rng.randint(1, 3)
        if kids[i] and i == 0 and (kind in ("dice", "loss", "tie") or rng.random() < 0.6):
            k = 1
        kinds.append(k)
        if k == 3:
            if rng.random() < 0.7:
                for c in kids[i]:
                    weight[c] = rng.choice([0, 1, 1, 2, 3])
            if not any(weight[c] for c in kids[i]):
                weight[rng.choice(kids[i])] = rng.randint(1, 5)
    points = []
    for i in range(m):
        if kind == "loss":
            points.append(-rng.randint(1, 300) / 10)
        elif kind == "tie":
            points.append(rng.choice([0.1, 0.1, 0.1, 0.7]))
        elif kind == "full":
            points.append(rng.randint(-10000, 10000) / 10)
        else:
            points.append(rng.randint(-20, 20))
    out += [str(m), " ".join(map(str, par)), " ".join(map(str, kinds)), " ".join(map(str, weight)), " ".join("%g" % x for x in points)]
print("\n".join(out))
