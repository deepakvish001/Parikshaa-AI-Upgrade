import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, V, kind = A[1], A[2], A[3], A[4]
print(n, q)
digits = {"zero": "0", "nine": "9", "two": "07"}.get(kind, "0123456789")
print("".join(rng.choice(digits) for _ in range(n)))
for i in range(q):
    a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("peel", "swing", "wide", "nine"):
        a, b = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    elif kind == "short":
        b = min(n, a + rng.randint(0, 3))
    if i == q - 1 or rng.random() < 0.2:
        print(2, a, b)
    elif kind == "swing":
        print(1, 1 + i % 2, n, 3 if i % 2 else -3)
    elif kind == "peel":
        print(1, a, b, rng.choice([1, 1, 2, -2]))
    elif kind == "up":
        print(1, a, b, rng.randint(1, V))
    elif kind == "fall":        # the level goes far below 0
        print(1, 1 + i % 2, n - i % 3, -V)
    elif kind == "drain":
        print(1, a, b, rng.randint(1, V) if i % 4 == 3 else -rng.randint(1, V))
    else:
        print(1, a, b, rng.choice([-1, 1]) * rng.randint(1, V))
