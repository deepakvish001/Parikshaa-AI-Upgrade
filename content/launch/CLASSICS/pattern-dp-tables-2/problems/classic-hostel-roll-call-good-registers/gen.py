import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


q, top, kind = A[1], A[2], A[3]
print(q)
if kind == "same":
    values = [top] * q
elif kind == "tiny":
    values = arr(q, 1, min(top, 4))
elif kind == "high":
    values = arr(q, max(1, top - 1000), top)
elif kind == "up":
    values = [1 + i % top for i in range(q)]
elif kind == "down":
    values = [top - i % top for i in range(q)]
else:
    values = arr(q, 1, top)
print(*values)
