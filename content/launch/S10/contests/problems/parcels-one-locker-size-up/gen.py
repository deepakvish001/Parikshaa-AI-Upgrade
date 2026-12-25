import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


k, kind = A[1], A[2]
V = 10**9
if kind == "tiny":
    p, c = arr(k, 0, 4), arr(k, 0, 4)
elif kind == "tight":
    p, c = arr(k, 1, 3), arr(k, 1, 3)
elif kind == "chain":
    p = [3 if i % 2 == 0 else 0 for i in range(k)]
    c = arr(k, 0, 3)
elif kind == "big":
    p, c = arr(k, V - 1000, V), arr(k, V - 1000, V)
elif kind == "full":
    p, c = [V] * k, [V] * k
elif kind == "shift":
    p = [V] * (k - 1) + [0]
    c = [0] + [V] * (k - 1)
elif kind == "climb":
    p = [V] + [0] * (k - 1)
    c = [0] * (k - 1) + [V]
else:
    p, c = arr(k, 0, V), arr(k, 0, V)
print(k)
print(*p)
print(*c)
