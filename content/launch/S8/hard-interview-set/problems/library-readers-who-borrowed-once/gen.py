import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, mode = A[1], A[2], A[3]
if mode == "distinct":
    ids = rng.sample(range(10**8, 10**9), n)
elif mode == "few":
    ids = arr(n, 1, 4)
else:
    ids = arr(n, 1, max(2, n // 2))
print(n, q)
print(*ids)
for _ in range(q):
    if mode == "distinct" or mode == "long":
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(min(l, r), max(l, r))
