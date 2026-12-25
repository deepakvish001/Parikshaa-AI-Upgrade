import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
c = 1
rows = []
if kind == "small":
    c = rng.randint(1, 3)
    rows = [(rng.randint(1, 4), rng.randint(1, 6), rng.randint(1, 9)) for _ in range(n)]
elif kind == "zigzag":
    c = rng.randint(1, 2)
    v = 0
    for i in range(n):
        v += rng.randint(0, 2)
        rows.append((v + 1, rng.choice([1, 2, 7, 8]), rng.randint(5, 20)))
elif kind == "falling":
    c = rng.randint(1, 5)
    rows = [(n - i, rng.randint(1, 3), rng.randint(1, 9)) for i in range(n)]
elif kind == "flat":
    c = rng.randint(1, 4)
    rows = [(3, rng.randint(1, 10), rng.randint(1, 12)) for _ in range(n)]
elif kind == "dear":
    c = 100000
    rows = [(rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 100000)) for _ in range(n)]
elif kind == "random":
    c = rng.randint(1, 5)
    rows = [(rng.randint(1, 100000), rng.randint(1, 100000), rng.randint(1, 100000)) for _ in range(n)]
elif kind == "rising":
    c = rng.randint(1, 3)
    rows = [(i + 1 + rng.randint(0, 50), rng.randint(1, 100000), rng.randint(60000, 100000)) for i in range(n)]
elif kind == "huge":
    c = rng.randint(1, 100000)
    rows = [(rng.randint(1, 3) + i // 100, 500, rng.randint(99000, 100000)) for i in range(n)]
elif kind == "near":
    c = rng.randint(1000, 3000)
    rows = [(i // 3 + rng.randint(1, 20), 50000 + rng.randint(-30, 30), rng.randint(1, 100000)) for i in range(n)]
elif kind == "bands":
    c = 1
    rows = [(rng.randint(1, 5), rng.choice([1, 100000]) if i % 7 == 0 else 50000 + rng.randint(0, 9), rng.randint(50000, 100000)) for i in range(n)]
print(n, c)
for row in rows:
    print(*row)
