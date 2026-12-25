import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "rise":
    y = [1 + i * (top - 1) // max(1, n - 1) for i in range(n)]
elif kind == "same":
    y = [top] * n
elif kind == "ends":
    y = [1 if i < n // 20 + 1 or i >= n - n // 20 - 1 else top for i in range(n)]
else:
    y = arr(n, 1, top)
print(*y)
srt = sorted(y)
for _ in range(q):
    p = rng.randint(1, n)
    Y = rng.randint(1, top)
    if kind in ("ends", "same", "all"):
        Y = top
    if rng.random() < 0.3:
        Y = rng.choice(y)
    have = sum(1 for v in srt if v <= Y) if n <= 100 else None
    k = rng.randint(1, n)
    if have and rng.random() < 0.6:
        k = rng.randint(1, have)
    if kind in ("ends", "same", "all"):
        k = rng.randint(max(1, n - 3), n)
        if kind == "ends":
            Y, k = 1, rng.randint(1, 2 * (n // 20 + 1))
        p = rng.choice([1, n, rng.randint(1, n)])
    print(p, Y, k)
