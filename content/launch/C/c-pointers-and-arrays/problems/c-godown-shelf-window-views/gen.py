import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "up":
    print(*range(1, n + 1))
elif kind == "same":
    print(*[7] * n)
else:
    print(*arr(n, 1, 9 if n < 20 else 1000000))
for i in range(q):
    if rng.randint(1, 6) == 1 and kind != "deep":
        print("R")
    elif kind == "far":
        print("C", rng.choice([-1000000000, -5, 0, n, 1000000000]), rng.choice([0, 3, 1000000000]))
    elif kind == "deep":
        print("C", rng.choice([0, 0, 0, 1]) if i % 3 else 0, 1000000000)
    elif kind == "neg":
        print("C", rng.randint(-n - 2, 0), rng.randint(0, n + 3))
    else:
        print("C", rng.randint(-3, n + 2), rng.randint(0, n + 2))
