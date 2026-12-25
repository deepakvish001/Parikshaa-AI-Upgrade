import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = {"few": 3, "same": 1, "big": 10**9, "mid": 20}.get(kind, 5)
seen = []
print(q)
for i in range(q):
    if kind == "sellempty":
        print(2, rng.randint(1, 5))
        continue
    if kind == "fill":
        t = 1 if i < q // 2 else 2
    else:
        t = rng.choice([1, 1, 2])
    if kind == "big":
        w = rng.choice(seen) if seen and t == 2 and rng.random() < 0.7 else rng.randint(1, hi)
        if rng.random() < 0.1:
            w = 10**9
        seen.append(w)
    else:
        w = rng.randint(1, hi)
    print(t, w)
