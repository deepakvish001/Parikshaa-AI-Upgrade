import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, g, top, pct, kind = A[1], A[2], A[3], A[4], A[5]
f = [1 if rng.randrange(100) < pct else 0 for _ in range(n)]
a = arr(n, 0, top)
if kind == "up":
    a, f = [i * g for i in range(n)], [0] * n
elif kind == "ok":
    a = [i * g + rng.randint(0, 3) if f[i] == 0 else i * g + 3 * i // n for i in range(n)]
print(n, g)
print(*a)
print(*f)
