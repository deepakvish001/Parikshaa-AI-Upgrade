import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, hi, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    a = arr(n, 1, hi)
elif kind == "long":
    a = arr(n, k + 1, max(k + 1, hi))
elif kind == "near":
    a = arr(n, k + 1, 2 * k + 3)
elif kind == "oneshort":
    a = arr(n, k + 1, max(k + 1, hi))
    a[rng.randrange(n)] = rng.choice([k, 1, rng.randint(1, k)])
elif kind == "equal":
    a = [rng.randint(k + 1, max(k + 1, hi))] * n
elif kind == "balanced":
    a = []
    for _ in range(n // 2):
        x = rng.randint(k + 1, max(k + 1, hi))
        a += [x, x]
    if n % 2:
        a.append(k + 1)
elif kind == "multiple":
    a = [(k + 1) * rng.randint(1, max(1, hi // (k + 1))) for _ in range(n)]
    a[0] += rng.randint(0, k)
else:
    a = [rng.randint(max(k + 1, hi - 5), max(k + 1, hi)) for _ in range(n)]
print(n, k)
print(*a)
