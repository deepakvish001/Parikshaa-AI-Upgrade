import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, q, kind = A[1], A[2], A[3], A[4]
print(n, k, q)
if kind == "hot":
    r = [(rng.randint(0, k - 1) + rng.randint(0, 1000) * i) for i in range(k + 1, n + 1)]
    r = [x if x <= 10**9 else x % i for x, i in zip(r, range(k + 1, n + 1))]
else:
    r = arr(n - k, 0, 10**9)
print(*r)
for _ in range(q):
    if kind == "late" or kind == "hot":
        print(rng.randint(max(1, n - n // 50), n), rng.randint(1, k))
    else:
        print(rng.randint(1, n), rng.randint(1, k))
