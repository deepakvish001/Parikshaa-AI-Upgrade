import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
t = 0
if kind == "random":
    a = arr(n, -10000, 10000)
    t = rng.randrange(-20000, 20001)
elif kind == "small":
    a = arr(n, -2, 2)
    t = rng.randrange(-3, 4)
elif kind == "zeros":
    a = [0] * n
elif kind == "ones":
    a = [1] * n
    t = 3
elif kind == "alternate":
    a = [5 if i % 2 == 0 else -5 for i in range(n)]
    t = rng.choice([0, 5, -5])
elif kind == "negative":
    a = arr(n, -3, -1)
    t = -rng.randrange(1, 6)
elif kind == "blocks":
    a = []
    while len(a) < n:
        a += [rng.choice([0, 1, -1])] * rng.randrange(1, max(2, n // 6))
    a = a[:n]
elif kind == "never":
    a = arr(n, 1, 10000)
    t = -1000000000
else:
    a = [rng.choice([0, 0, 0, 7]) for _ in range(n)]
    t = 7
print(n, min(k, n), t)
print(*a)
