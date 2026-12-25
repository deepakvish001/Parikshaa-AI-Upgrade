import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 10**7
span = top if kind in ("far", "rand", "ends", "odd") else max(n, 30)
if kind == "far" or kind == "ends":
    half = n // 2
    x = list(range(half)) + list(range(top - (n - half) + 1, top + 1))
else:
    x = sorted(rng.sample(range(span + 1), n))
if kind == "zero":
    w = [rng.choice([0, 0, 0, 1, 2]) for _ in range(n)]
elif kind == "far":
    w = [1000] * n
elif kind == "ends":
    w = [1000 if i < n // 3 else rng.randint(0, 1) for i in range(n)]
elif kind == "odd":
    w = [rng.choice([0, 1, 1, 3]) for _ in range(n)]
else:
    w = arr(n, 0, 9 if kind == "small" else 1000)
print(n, q)
print(*x)
print(*w)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        print(1, rng.randint(1, n), rng.randint(0, 1000 if kind in ("rand", "far", "ends") else 3))
        continue
    if kind in ("far", "ends", "rand") and n > 100 and j % 2 == 0:
        l, r = rng.randint(1, n // 100), rng.randint(n - n // 100, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(2, l, r)
