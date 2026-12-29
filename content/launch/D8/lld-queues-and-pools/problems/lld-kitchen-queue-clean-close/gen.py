import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, limit, kind = A[0], A[1], A[2], A[3]
share = {"mix": 0.5, "full": 0.7, "empty": 0.3, "waves": 0.5}[kind]
close_at = q * 3 // 4 if kind != "waves" else q - 4
print(q, limit)
for i in range(q):
    if kind == "waves" and i % 24 == 0:
        share = 1.1 - share if i else 0.85
    if i == close_at or (i > close_at and rng.random() < 0.1):
        print("close")
    elif rng.random() < share:
        print("put", rng.randint(0, 9) if rng.random() < 0.3 else rng.randint(10, 999))
    else:
        print("take")
