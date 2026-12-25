import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b, k, q, kind = A[1], A[2], A[3], A[4], A[5]
pairs = []
if kind == "chain":
    a = b = min(a, b)
    for i in range(1, a + 1):
        pairs.append((i, i))
        if i < a:
            pairs.append((i, i + 1))
    rng.shuffle(pairs)
    pairs = pairs[:k]
elif kind == "hub":
    for _ in range(k):
        x, y = rng.randint(1, a), rng.randint(1, b)
        if rng.random() < 0.5:
            y = rng.randint(1, min(3, b))
        pairs.append((x, y))
else:
    for _ in range(k):
        pairs.append((rng.randint(1, a), rng.randint(1, b)))
k = len(pairs)
q = k if q < 0 else min(q, k)
print(a, b, k, q)
for x, y in pairs:
    print(x, y)
print(*rng.sample(range(1, k + 1), q))
