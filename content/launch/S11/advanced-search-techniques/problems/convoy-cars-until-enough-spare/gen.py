import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "small":
    v = arr(n, 0, 9)
    top, far = 9, 30
elif kind == "zero":
    v = [0 if rng.random() < 0.7 else rng.randint(1, 5) for _ in range(n)]
    top, far = 5, 10
elif kind == "spike":
    v = [100 if rng.random() < 0.15 else rng.randint(0, 3) for _ in range(n)]
    top, far = 100, 60
elif kind in ("big", "deep"):
    v = arr(n, 0, 10**9)
    top, far = 10**9, n * 3 * 10**8
elif kind == "full":
    v = [10**9] * n
    top, far = 10**9, (n - 1) * 10**9
else:
    v = arr(n, 0, 2)
    v[0] = 10**9
    top, far = 2, n
print(n, q)
print(*v)
for j in range(q):
    if j % 3 == 1:
        i = rng.randint(1, n)
        if kind == "front":
            i = 1 if rng.random() < 0.5 else rng.randint(1, n)
            print(1, i, rng.choice([10**9, 0, 2]))
        else:
            print(1, i, 10**9 if kind == "full" else rng.randint(0, top))
    else:
        s = rng.randint(1, n)
        if kind in ("deep", "full", "front"):
            s = rng.randint(1, max(1, n // 20))
            x = rng.randint(max(1, far // 2), max(1, far + 5))
        else:
            x = rng.randint(1, max(1, far))
        print(2, s, x)
