import random
import sys

# Args: seed n high kind. kind: random, rise, fall, equal (all high), lopsided (most seniors
# bunched at the left), runs (falling blocks of high equal years), mountain (pairs), saw.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, high, kind = A[1], A[2], A[3]
if kind == "rise":
    a = [min(i + 1, 100000) for i in range(n)]
elif kind == "fall":
    a = [min(n - i, 100000) for i in range(n)]
elif kind == "equal":
    a = [high] * n
elif kind == "lopsided":
    a = [5 if i < 40 or i % 1000 == 0 else rng.randint(1, 4) for i in range(n)]
elif kind == "runs":
    a = [(n - i) // high + 1 for i in range(n)]
elif kind == "mountain":
    a = [min(i, n - 1 - i) + 1 for i in range(n)]
elif kind == "saw":
    a = [1 + i % 2 for i in range(n)]
else:
    a = [rng.randint(1, high) for _ in range(n)]
print(n)
print(*a)
