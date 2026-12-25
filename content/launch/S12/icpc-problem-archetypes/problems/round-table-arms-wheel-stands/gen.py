import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
k = rng.randint(1, max(1, n))
top = 4 if n <= 8 else 10**9
if mode == "random":
    a = arr(n, 0, top)
elif mode == "many":
    k = 10**9
    a = arr(n, 0, top) if n <= 8 else [rng.randint(top - 5, top) for _ in range(n)]
elif mode == "equal":
    v = rng.randint(1, top)
    a = [v] * n
    k = rng.choice([n, n // 2 or 1, 1])
elif mode == "one":
    k = 1
    a = arr(n, top // 2, top)
elif mode == "spike":
    a = arr(n, 0, 1)
    a[rng.randrange(n)] = top
elif mode == "seam":
    a = arr(n, 0, 1)
    a[0] = top
    a[n - 1] = top
    k = n
elif mode == "alt":
    a = [top if i % 2 == 0 else 0 for i in range(n)]
    k = 10**9
else:
    a = [0] * n
print(n, k)
print(*a)
