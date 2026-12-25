import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

count, kind = A[1], A[2]
rows = []
for i in range(count):
    k = 9 * rng.randint(1, 111111111)
    m = rng.randint(10**11, 10**12)
    if kind == "small":
        k = 9 * rng.randint(1, 120) if rng.random() < 0.85 else rng.randint(1, 1200)
        m = rng.randint(1, 60)
    elif kind == "tiny":
        k = rng.choice([9, 18, 27, 99, 108, 999, 189, 900, 10, 8])
        m = rng.randint(1, 150)
    elif kind == "nines":
        k = rng.choice([999999999, 99999999, 999999990, 899999991, 111111111, 900000000])
        m = 10**12 - rng.randint(0, 9)
    elif kind == "no":
        if rng.random() < 0.5:
            k = rng.randint(1, 10**9)
    rows.append((k, m))
print(count)
for k, m in rows:
    print(k, m)
