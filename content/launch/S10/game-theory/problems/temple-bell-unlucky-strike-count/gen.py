import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, m, q, top, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    days = [rng.randint(1, top) for _ in range(q)]
elif kind == "all":
    days = list(range(1, q + 1))
elif kind == "huge":
    days = [rng.randint(top - 10**6, top) for _ in range(q)]
elif kind == "near":
    p = k + m + 1 if 2 * m <= k else m
    days = []
    for _ in range(q):
        base = p * rng.randint(0, max(0, top // p - 1))
        days.append(max(1, min(top, base + rng.choice([0, 1, m, m + 1, 2 * m, k, k + 1, p - 1]))))
print(k, m, len(days))
for d in days:
    print(d)
