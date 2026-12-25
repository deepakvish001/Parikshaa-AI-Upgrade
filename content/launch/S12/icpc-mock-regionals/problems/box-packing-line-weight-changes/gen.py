import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
C = rng.randint(1, 10)
if kind in ("big", "heavy", "light", "long", "sparse"):
    C = 10
w = arr(n, 1, C)
if kind == "heavy":
    w = [rng.randint(C // 2 + 1, C) for _ in range(n)]
if kind in ("light", "long"):
    w = [1] * n
if kind == "half":
    C = 10
    w = [rng.choice([5, 5, 6, 4]) for _ in range(n)]
if kind == "sparse":
    w = [1] * n
    for i in range(0, n, 1000):
        w[i] = 10
qs = []
for i in range(q):
    t = rng.choice([1, 2, 2, 3, 3]) if i < q - 1 else rng.choice([2, 3])
    if kind == "long":
        if t == 1:
            qs.append((1, rng.randint(n // 2, n), rng.randint(1, 2)))
        elif t == 2:
            qs.append((2, rng.randint(1, 3), n - rng.randint(0, 2)))
        else:
            qs.append((3, rng.randint(1, 3), rng.randint(n // C - 5, n // C + 1)))
        continue
    l = rng.randint(1, n)
    if t == 1:
        qs.append((1, l, rng.randint(1, C) if kind != "heavy" else rng.randint(C // 2 + 1, C)))
    elif t == 2:
        qs.append((2, l, rng.randint(l, n)))
    else:
        top = max(1, sum(w[l - 1:]) // C + 2) if n <= 100 else max(1, (n - l) // 3)
        qs.append((3, l, rng.randint(1, min(n, top))))
print(n, q, C)
print(*w)
for t in qs:
    print(*t)
