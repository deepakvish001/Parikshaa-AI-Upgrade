import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
length, m = A[2], A[3]
p = A[4] if len(A) > 4 else rng.choice([x for x in range(1, 100) if x != 50])
start = rng.randrange(length)
if kind == "random":
    pool = set()
    while len(pool) < m:
        pool.add(rng.randrange(length))
    houses = list(pool)
elif kind == "block":
    base = rng.randrange(length)
    houses = [(base + i) % length for i in range(m)]
elif kind == "inside":
    base = rng.randrange(length)
    houses = [(base + i) % length for i in range(m)]
    start = houses[m // 2]
elif kind == "spread":
    houses = [i * length // m for i in range(m)]
    start = houses[0]
elif kind == "two":
    half = m // 2
    pool = list(dict.fromkeys([i % length for i in range(m - half)] + [(length // 2 + i) % length for i in range(half)]))
    x = 0
    while len(pool) < m:
        if x not in pool:
            pool.append(x)
        x += 1
    houses = pool
else:
    base = rng.randrange(length)
    houses = [(base - i) % length for i in range(m)]
    start = (base + length // 2) % length
rng.shuffle(houses)
print(length, start, p, len(houses))
print(*houses)
