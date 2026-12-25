import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed = A[0]
kind = A[3]
b = max(1, A[1])
q = max(1, A[2])
limit = rng.randint(1, 10 if b > 20 else 4)
if kind == "plenty":
    copies = [100] * b
    torn = [0] * b
elif kind == "scarce":
    copies = [rng.randint(0, 1) for _ in range(b)]
    torn = [0] * b
else:
    copies = [rng.randint(0, 4) for _ in range(b)]
    torn = [1 if rng.random() < 0.15 else 0 for _ in range(b)]
print(b, q, limit)
print(*copies)
print(*torn)
for i in range(q):
    t = 1 if rng.random() < 0.25 else 2
    if kind == "full":
        k = limit
    elif kind == "over":
        k = rng.choice([limit, limit + 1, limit - 1, 0])
    else:
        k = rng.randint(0, min(12, limit + 2))
    k = max(0, min(12, k))
    top = b if rng.random() < 0.85 else b + 2
    books = [rng.randint(1, min(1000, top)) for _ in range(k)]
    print(t, k, *books)
