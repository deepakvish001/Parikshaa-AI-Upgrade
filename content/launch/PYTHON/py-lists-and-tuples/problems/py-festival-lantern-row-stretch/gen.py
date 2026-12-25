import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 3 if kind == "small" else 1000
print(n, q)
print(*[rng.randint(1, top) for _ in range(n)])
length = n
for _ in range(q):
    start = rng.randint(1, length + 1)
    end = rng.randint(start - 1, length)
    k = rng.randint(0, 50 if kind in ("big", "small") else 4)
    if kind == "same":
        k = end - start + 1
        if k > 50:
            end, k = start + 49, 50
    if kind == "insert":
        end = start - 1
    if kind == "delete":
        k = 0
        end = rng.randint(start - 1, min(length, start + 3))
    if kind == "tail":
        start = length + 1 if rng.random() < 0.5 else max(1, length)
        end = length
    if kind == "big":
        end = min(end, start + 2)
        k = 50
    print(start, end, k, *[rng.randint(1, top) for _ in range(k)])
    length += k - (end - start + 1)
