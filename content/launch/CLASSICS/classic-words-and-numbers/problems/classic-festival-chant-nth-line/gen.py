import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, length, kind = A[1], A[2], A[3]
if kind == "same":
    d = str(rng.randint(1, 9))
    first = d * length
elif kind == "two":
    a, b = rng.sample("123456789", 2)
    first = "".join(rng.choice([a, a, a, b]) for _ in range(length))
elif kind == "distinct":
    first = "".join(str(i % 9 + 1) for i in range(length))
elif kind == "low":
    first = "".join(rng.choice("123") for _ in range(length))
else:
    first = "".join(rng.choice("123456789") for _ in range(length))
print(n)
print(first)
