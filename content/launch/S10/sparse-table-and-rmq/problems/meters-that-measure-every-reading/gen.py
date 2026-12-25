import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "small":
    c = [rng.choice([1, 2, 3, 4, 6, 8, 12]) for _ in range(n)]
elif kind == "equal":
    c = [rng.choice([7, 999999937])] * n
elif kind == "mostly":
    d = rng.randint(1, 1000)
    c = [d if rng.random() < 0.3 else d * rng.randint(2, 900000) for _ in range(n)]
elif kind == "nobase":
    c = [rng.choice([6, 10, 15]) for _ in range(n)]
else:
    c = [rng.randint(1, 10**9) for _ in range(n)]
    for _ in range(n // 10):
        c[rng.randrange(n)] = 1
print(n, q)
print(*c)
for _ in range(q):
    if kind in ("equal", "mostly") and n > 100 and rng.random() < 0.8:
        l = rng.randint(1, n // 10)
        r = rng.randint(n - n // 10, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    print(min(l, r), max(l, r))
