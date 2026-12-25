import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
big = 10**9
k = rng.randint(1, n)
if kind == "small":
    bonus = arr(m, 0, 6)
    items = [(rng.randint(1, m), rng.randint(0, 6)) for _ in range(n)]
elif kind == "flat":
    bonus = [rng.choice([0, 5])] * m
    items = [(rng.randint(1, m), 3) for _ in range(n)]
elif kind == "bonus":
    bonus = arr(m, 3, 12)
    items = [(rng.randint(1, m), rng.randint(0, 4)) for _ in range(n)]
elif kind == "random":
    bonus = arr(m, 0, big)
    items = [(rng.randint(1, m), rng.randint(0, big)) for _ in range(n)]
elif kind == "huge":
    k = n
    bonus = [big] * m
    items = [(i % m + 1, big) for i in range(n)]
elif kind == "distinct":
    k = n // 2
    bonus = arr(m, big // 2, big)
    items = [(i % m + 1, rng.randint(0, big // 2)) for i in range(n)]
else:
    k = n // 2
    bonus = arr(m, 0, big)
    items = sorted((rng.randint(1, m), rng.randint(0, big)) for _ in range(n))
print(n, m, k)
print(*bonus)
for t, v in items:
    print(t, v)
