import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
items = []
count = rng.randint(3, 10) if kind in ("small", "shared", "half") else 10
for _ in range(count):
    if kind == "small":
        m = rng.randint(1, 60); items.append((m, rng.randint(0, 70), rng.randint(0, 70)))
    elif kind == "shared":
        p = rng.choice([2, 3, 5])
        m = p ** rng.randint(2, 5) * rng.choice([1, 7, 11])
        items.append((m, p * rng.randint(1, 30), p * rng.randint(1, 30)))
    elif kind == "half":
        p = rng.choice([2, 3])
        m = p ** rng.randint(1, 4) * rng.choice([5, 7, 13])
        u = rng.randint(1, 50) * p + 1
        items.append((m, p * rng.randint(1, 9), rng.choice([u, p * rng.randint(1, 9)])))
    elif kind == "any":
        items.append((rng.randint(10**11, 10**12), rng.randint(0, 10**12), rng.randint(0, 10**12)))
    elif kind == "prime":
        m = rng.choice([999999999989, 999999999961, 999966000289, 999983 * 999979])
        items.append((m, rng.randint(2, 10**12), rng.randint(2, 10**12)))
    elif kind == "evens":
        m = rng.choice([2**39, 3**25, 2**20 * 3**12, 1000000000000])
        items.append((m, 6 * rng.randint(1, 10**11), 6 * rng.randint(1, 10**11)))
    else:
        m = rng.choice([999999999989, 2**39, 999999999961])
        items.append((m, rng.choice([1, 0, m - 1, 3, 2]), rng.choice([0, 1, m - 1, 5, 2])))
print(len(items))
for row in items:
    print(*row)
