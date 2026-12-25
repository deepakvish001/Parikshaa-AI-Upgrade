import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind, change = A[1], A[2], A[3], A[4], A[5]
roads = []
if kind in ("chain", "gate"):
    last = n - 1 if kind == "gate" else n
    for i in range(1, last):
        roads.append((i, i + 1))
    if kind == "gate":
        for _ in range(3):
            roads.append((rng.randint(max(1, n - 40), n - 1), n))
    while len(roads) < m:
        a = rng.randint(1, max(1, last - 1))
        b = rng.randint(a + 1, max(a + 1, last)) if rng.random() < 0.3 else min(max(a + 1, last), a + rng.randint(1, 90))
        if b > a and b <= max(2, last):
            roads.append((a, b))
elif kind == "layers":
    wide = max(1, int(n ** 0.5))
    while len(roads) < m:
        a = rng.randint(1, n - 1)
        b = min(n, a + rng.randint(1, 2 * wide))
        roads.append((a, b))
else:
    while len(roads) < m:
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            roads.append((min(a, b), max(a, b)))
roads = roads[:m] if len(roads) > m and kind == "random" else roads
m = len(roads)
rng.shuffle(roads)
key = [i + 1 for i, r in enumerate(roads) if r[1] == n] or [1]
print(n, m, q)
for r in roads:
    print(*r)
if kind == "gate":
    begin = [(1, e) for e in key]
else:
    begin = []
for i in range(q):
    if i < len(begin) and i < q - 1:
        print(*begin[i])
    elif i < q - 1 and (i % 2 == 0 if change > 100 else rng.randint(1, 100) <= change):
        print(1, rng.choice(key) if rng.random() < 0.08 or n < 5 else rng.randint(1, m))
    elif kind in ("chain", "gate") and n > 500:
        print(2, rng.randint(1, n // 50), n - (rng.randint(0, 9) if kind == "chain" else 0))
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u > v and rng.random() < 0.9:
            u, v = v, u
        print(2, u, v)
