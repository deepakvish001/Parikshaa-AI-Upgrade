import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = max(1, n // 3)
k = rng.randint(1, n)
c = rng.randint(1, 3)
if kind == "small":
    rows = [(rng.randint(1, m), rng.randint(0, 9), rng.randint(1, 9)) for _ in range(n)]
elif kind == "cap1":
    c = 1
    rows = [(rng.randint(1, max(1, n // 2)), rng.randint(0, 20), rng.randint(1, 20)) for _ in range(n)]
elif kind == "zero":
    rows = [(rng.randint(1, m), 0 if rng.random() < 0.8 else rng.randint(1, 3), rng.randint(1, 9)) for _ in range(n)]
elif kind == "same":
    rows = [(rng.randint(1, m), 3, 4) for _ in range(n)]
elif kind == "free":
    c = n
    rows = [(rng.randint(1, m), rng.randint(0, 30), rng.randint(1, 30)) for _ in range(n)]
elif kind == "mixed":
    rows = [(rng.randint(1, m), v := rng.randint(1, 5), v) if rng.random() < 0.3 else (rng.randint(1, m), rng.randint(200, 500), rng.randint(300, 500)) for _ in range(n)]
elif kind == "big":
    c = rng.randint(1, 20)
    m = max(1, n // 10)
    rows = [(rng.randint(1, m), rng.randint(0, 500), rng.randint(1, 500)) for _ in range(n)]
elif kind == "slow":
    c = n
    rows = []
    for i in range(n):
        h = rng.choice([1, 2, 3, 500, 499, 400])
        rows.append((rng.randint(1, m), min(500, h + rng.randint(0, 3)) if h < 10 else rng.randint(300, h), h))
    k = rng.randint(n // 3, n // 2)
elif kind == "near":
    c = 5
    m = max(1, n // 4)
    rows = [(rng.randint(1, m), rng.randint(496, 500), rng.randint(496, 500)) for _ in range(n)]
else:
    c = n
    m = 1
    rows = [(1, 500, rng.randint(499, 500)) for _ in range(n)]
    k = n
count = {}
for r in rows:
    count[r[0]] = count.get(r[0], 0) + 1
room = sum(min(v, c) for v in count.values())
k = max(1, min(k, room))
if kind in ("big", "near"):
    k = max(1, room - rng.randint(0, room // 2))
c = min(c, n)
print(n, k, c)
for r in rows:
    print(*r)
