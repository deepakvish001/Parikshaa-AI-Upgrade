import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, hi, kind = A[1], A[2], A[3], A[4]
print(n, q)
w = arr(n, 0, hi)
if kind == "zeros":
    w = [x if rng.random() < 0.3 else 0 for x in w]
print(*w)
for _ in range(q):
    if kind == "wide":
        l, r = rng.randint(1, max(1, n // 100)), rng.randint(n - n // 100, n)
        r = max(r, l)
        S = sum(w[l - 1:r]) if n < 100 else None
        d = rng.randint(10**14, 10**15) if S is None else rng.randint(0, 10**15)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        d = rng.randint(0, 10**18) if rng.random() < 0.5 else rng.randint(0, 40)
    print(l, r, d)
