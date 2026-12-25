import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import datetime
t, total, kind = A[1], A[2], A[3]
print(t)
left = total
for i in range(t):
    k = left // (t - i)
    if t > 1:
        k = rng.randint(0, min(left, 2 * k))
    left -= k
    print(k)
    base = datetime.date(rng.randint(2020, 2025), rng.randint(1, 12), rng.randint(1, 28))
    span = {"dense": max(1, k // 2), "sparse": 1000, "dash": 10, "ties": 3 * k + 1}.get(kind, k + 5)
    for j in range(k):
        step = rng.randint(0, span)
        if kind == "ties":
            step = 3 * j
        d = base + datetime.timedelta(days=min(step, 1000))
        p = {"dash": 60, "dense": 10, "ties": 0, "alldash": 100}.get(kind, 25)
        print(d.isoformat(), "-" if rng.randint(1, 100) <= p else rng.choice([0, 500, rng.randint(0, 40)]))
