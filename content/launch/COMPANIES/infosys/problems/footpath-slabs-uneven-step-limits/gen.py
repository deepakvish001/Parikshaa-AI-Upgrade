import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**7
u, d = rng.randint(0, 3), rng.randint(0, 3)
if kind == "random":
    h = arr(n, 0, 8)
elif kind == "wide":
    u, d = rng.randint(0, big), rng.randint(0, big)
    h = arr(n, 0, big)
elif kind == "zero":
    u, d = 0, 0
    h = arr(n, 0, 5)
elif kind == "uponly":
    d = 0
    h = arr(n, 0, 6)
elif kind == "tail":
    u, d = 0, 0
    h = [0] * (n - 1) + [big]
elif kind == "head":
    u, d = 0, 0
    h = [big] + [0] * (n - 1)
elif kind == "slope":
    u, d = 1, 7
    h = [0] * (n - 1) + [big]
elif kind == "flat":
    h = [rng.randint(0, big)] * n
else:
    u, d = 5, 1
    h = [big if i % 997 == 500 else rng.randint(0, 10) for i in range(n)]
print(n, u, d)
print(*h)
