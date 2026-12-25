import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, tops, topd, topw, kind = A[1], A[2], A[3], A[4], A[5], A[6]
seats = [rng.randint(0, tops) for _ in range(m)]
groups = []
if kind == "random":
    for _ in range(n):
        groups.append((rng.randint(1, m), rng.randint(1, topd), rng.randint(1, topw)))
elif kind == "early":
    for _ in range(n):
        groups.append((1 + int(m * rng.random() ** 4), rng.randint(1, topd), rng.randint(1, topw)))
elif kind == "late":
    for _ in range(n):
        groups.append((m - int(m * rng.random() ** 4), rng.randint(1, topd), rng.randint(1, topw)))
elif kind == "tight":
    # every group needs about all the trains it can still catch
    for _ in range(n):
        a = rng.randint(1, m)
        w = rng.randint(1, topw)
        d = w * max(1, m - a + 1 - rng.randint(0, 1)) - rng.randint(0, w - 1)
        groups.append((a, min(topd, max(1, d)), w))
elif kind == "mixed":
    # big groups with a large limit against small groups with a tiny one
    for i in range(n):
        a = rng.randint(1, max(1, m * 2 // 3))
        if i % 2:
            groups.append((a, rng.randint(max(1, topd // 2), topd), topw))
        else:
            w = max(1, topw // (m + 1))
            groups.append((a, max(1, min(topd, w * (m - a + 1) - rng.randint(0, w))), w))
elif kind == "waves":
    # crowds arrive at a few trains; empty and full trains alternate
    gates = [rng.randint(1, m) for _ in range(max(1, m // 8))]
    seats = [rng.randint(tops // 2, tops) if (j // max(1, m // 10)) % 2 else rng.randint(0, tops // 10) for j in range(m)]
    for _ in range(n):
        groups.append((rng.choice(gates), rng.randint(1, topd), rng.randint(1, topw)))
elif kind == "same":
    seats = [tops] * m
    groups = [(rng.randint(1, m), topd, topw) for _ in range(n)]
elif kind == "ones":
    for _ in range(n):
        groups.append((rng.randint(1, m), rng.randint(1, topd), 1))
print(n, m)
print(*seats)
for g in groups:
    print(*g)
