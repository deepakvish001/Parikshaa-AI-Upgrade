import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
a, b = arr(n, 0, top), arr(n, 0, top)
if kind == "zero":
    a, b = [0] * n, [0] * n
elif kind == "equal":
    b = a[:]
elif kind == "alt":
    a = [top if i % 2 else 0 for i in range(n)]
    b = [0 if i % 2 else top for i in range(n)]
elif kind == "oneside":
    a = [rng.randint(top // 2, top) for _ in range(n)]
    b = [rng.randint(0, top // 2) for _ in range(n)]
elif kind == "spike":
    b = [0] * n
    a = [0] * n
    for _ in range(max(1, n // 6)):
        i = rng.randrange(n)
        if rng.random() < 0.5:
            a[i] = top
        else:
            b[i] = top
elif kind == "trap":
    a = [top if i % 3 == 0 else 0 for i in range(n)]
    b = [0 if i % 3 == 0 else rng.randint(top - top // 4, top) for i in range(n)]
elif kind == "runs":
    size = max(1, n // 7)
    a = [rng.randint(top // 2, top) if i // size % 2 else rng.randint(0, top // 2) for i in range(n)]
    b = [top - x for x in a]
elif kind == "full":
    a, b = [top] * n, [top] * n
elif kind == "slope":
    a = [top * i // n for i in range(n)]
    b = [top - x for x in a]
elif kind == "ends":
    a = [rng.randint(0, top // 8) for _ in range(n)]
    b = [rng.randint(0, top // 8) for _ in range(n)]
    a[0] = top
    b[-1] = top
elif kind == "close":
    b = [max(0, min(top, x + rng.randint(-1, 1))) for x in a]
elif kind == "pairs":
    a = [rng.randint(0, top) if i // 2 % 2 else 0 for i in range(n)]
    b = [0 if i // 2 % 2 else rng.randint(0, top) for i in range(n)]
print(n)
print(*a)
print(*b)
