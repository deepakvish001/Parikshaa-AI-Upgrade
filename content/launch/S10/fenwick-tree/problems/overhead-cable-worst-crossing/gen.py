import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
TOP = 10**6
print(n)
for i in range(n):
    if kind == "small":
        a, b = sorted(rng.sample(range(1, 9), 2))
    elif kind == "nest":
        a, b = i + 1, 2 * n + 2 - i
    elif kind == "chain":
        a, b = i + 1, n + i + 1
    elif kind == "chainrev":
        a, b = n - i, 2 * n - i
    elif kind == "same":
        a, b = 5, TOP
    elif kind == "ends":
        a, b = (i % 100 + 1, 500000 + i % 50) if i % 2 else (100 + i % 100, 600000 + i % 7)
    elif kind == "touch":
        a = i % 6 + 1
        b = a + rng.randint(1, 3)
    elif kind == "far":
        a, b = sorted(rng.sample((1, 2, 3, TOP - 2, TOP - 1, TOP), 2))
    else:
        a, b = sorted(rng.sample(range(1, TOP + 1), 2))
    print(a, b)
