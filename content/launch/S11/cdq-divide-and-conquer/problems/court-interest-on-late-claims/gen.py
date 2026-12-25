import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
rows = []
big = q > 500
for i in range(q):
    ask = rng.random() < 0.5
    if kind == "small":
        day, court, rate = lambda: rng.randint(1, 8), lambda: rng.randint(1, 4), lambda: rng.randint(1, 5)
    elif kind == "large":
        day, court, rate = lambda: rng.randint(900000, 1000000), lambda: rng.choice((1, 2, 99999, 100000)), lambda: rng.randint(9000, 10000)
    elif kind == "oneday":
        day, court, rate = lambda: 5, lambda: rng.randint(1, 5), lambda: rng.randint(1, 9)
    else:
        day, court, rate = lambda: rng.randint(1, 1000000), lambda: rng.randint(1, 100000), lambda: rng.randint(1, 10000)
    if kind == "late":
        ask = rng.random() < 0.5
        if ask:
            rows.append((2, rng.randint(1, 1000000), 1, 100000))
        else:
            rows.append((1, max(1, 1000000 - i * 20 - rng.randint(0, 19)), rng.randint(1, 100000), 10000))
        continue
    if kind == "heavy":
        if i < q // 2:
            rows.append((1, rng.randint(1, 1000), rng.randint(1, 100000), 10000))
        else:
            rows.append((2, 1000000, 1, 100000))
        continue
    if kind == "askfirst":
        ask = i < q // 2
    if ask:
        a, b = court(), court()
        if rng.random() < 0.4:
            a, b = 1, 100000 if kind != "small" else 4
        rows.append((2, day(), min(a, b), max(a, b)))
    else:
        rows.append((1, day(), court(), rate()))
if not any(r[0] == 2 for r in rows):
    rows[-1] = (2, rng.randint(1, 8), 1, 4)
print(q)
for r in rows:
    print(*r)
