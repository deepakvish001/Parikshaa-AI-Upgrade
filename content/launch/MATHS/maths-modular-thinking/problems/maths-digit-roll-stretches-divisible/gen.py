import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
if k == 0:
    k = rng.choice([1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 3, 6, 7, 12, 50, 125])
if kind == "random":
    s = "".join(rng.choice("0123456789") for _ in range(n))
elif kind == "zeros":
    s = "0" * n
elif kind == "few":
    s = "".join(rng.choice("025") for _ in range(n))
elif kind == "repeat":
    s = ("12500" * (n // 5 + 1))[:n]
elif kind == "ones":
    s = "1" * n
print(s)
print(k)
