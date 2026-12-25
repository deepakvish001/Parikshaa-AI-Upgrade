import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = n > 100
top = 10**6 if big else 12
gap = 1000 if big else 3
price = 1000 if big else 4
rows = []
for i in range(n):
    a = rng.randint(0, top)
    p, q = rng.randint(0, price), rng.randint(0, price)
    l = rng.randint(0, gap)
    r = rng.randint(l, gap)
    if kind == "sorted":
        a = i * top // n
    elif kind == "reversed":
        a = (n - 1 - i) * top // n
    elif kind == "same":
        a = top // 2
    elif kind == "two":
        a = rng.choice([0, top])
    elif kind == "fixed":
        r = l
    elif kind == "tight":
        a, l, r = (n - 1 - i) * top // n, gap, gap
    elif kind == "free":
        l, r = 0, gap
    elif kind == "zero":
        p, q = rng.choice([0, p]), rng.choice([0, q])
        if rng.random() < 0.3:
            p = q = 0
    elif kind == "late":
        p, q = rng.randint(0, 1), price
    elif kind == "early":
        p, q = price, rng.randint(0, 1)
    elif kind == "unit":
        p = q = price
    elif kind == "small":
        l, r = 0, 1
    elif kind == "far":
        a = top if i < n // 2 else 0
        p, q = price, price
        l, r = gap // 2, gap
    elif kind == "saw":
        a = (i % 50) * top // 50
        p, q = price, price - (i % 3)
    if i == 0:
        l = r = 0
    rows.append((a, p, q, l, r))
print(n)
for row in rows:
    print(*row)
