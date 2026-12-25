import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "few":
    c = arr(n, 1, rng.randint(2, 3))
    k = rng.randint(2, max(2, n // 2))
elif kind == "many":
    c = arr(n, 1, 8)
    k = 2
elif kind == "planted":
    block = arr(max(2, n // 4), 1, 5)
    c = []
    while len(c) < n:
        names = rng.sample(range(1, 10**9), 5)
        c += [names[x - 1] for x in block] + arr(rng.randint(0, 2), 1, 10**9)
    c = c[:n]
    k = rng.randint(2, 3)
elif kind == "same":
    c = [rng.randint(1, 10**9)] * n
    k = rng.randint(2, max(2, n // 2))
elif kind == "distinct":
    c = rng.sample(range(1, 10**9), n)
    k = rng.randint(2, n)
elif kind == "period":
    p = rng.randint(2, 6)
    c = [(i % p) + 1 for i in range(n)]
    k = rng.randint(2, max(2, n // p))
elif kind == "two":
    c = arr(n, 1, 2)
    k = 2
else:
    c = [1 if bin(i).count("1") % 2 else 2 for i in range(n)]
    k = 2
print(n, min(k, n))
print(*c)
