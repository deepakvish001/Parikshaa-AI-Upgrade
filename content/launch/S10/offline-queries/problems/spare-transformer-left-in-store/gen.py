import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
q = n
hi = 8 if n <= 60 else 10**6
if kind == "ties":
    cap = [rng.randint(1, 3) for _ in range(n)]
    hi = 4
else:
    cap = arr(n, 1, hi)
out = arr(n, 1, hi)
if kind == "full":
    out = [10**6] * n
print(n, q)
print(*cap)
print(*out)
for i in range(q):
    day, need = rng.randint(1, hi), rng.randint(1, hi)
    if kind == "exact":
        j = rng.randrange(n)
        day, need = max(1, out[j] - rng.randint(0, 1)), cap[j]
    if kind == "full":
        day, need = rng.randint(1, hi // 2), rng.randint(1, 100)
    if kind == "late":
        day, need = max(1, hi - rng.randint(0, hi // 100)), rng.randint(1, 100)
    print(day, need)
