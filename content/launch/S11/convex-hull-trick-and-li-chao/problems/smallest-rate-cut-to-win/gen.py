import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
rows = []
for i in range(n):
    if kind == "small":
        fee, rate = rng.randint(0, 40), rng.randint(0, 9)
    elif kind == "close":
        rate = rng.randint(0, 12)
        fee = max(0, (12 - rate) * (12 - rate) // 2 + rng.randint(0, 3))
    elif kind == "samerate":
        fee, rate = rng.randint(0, 30), rng.choice([3, 5])
    elif kind == "dear":
        fee, rate = rng.randint(0, 500), rng.randint(0, 9)
    elif kind in ("long", "beyond"):
        k = i if i < n // 2 else rng.randint(0, n // 2)
        rate = n - k
        fee = k * (k + 1) // 2 + (0 if i < n // 2 else rng.randint(0, 10**7))
        if kind == "beyond":
            fee += rng.choice([0, 10**11])
    elif kind == "big":
        fee, rate = rng.randint(0, 10**12), rng.randint(10**6 - 10**5, 10**6)
    else:
        fee, rate = rng.randint(0, 10**12), rng.randint(0, 10**6)
    rows.append((fee, rate))
rng.shuffle(rows)
print(n, top)
for row in rows:
    print(*row)
