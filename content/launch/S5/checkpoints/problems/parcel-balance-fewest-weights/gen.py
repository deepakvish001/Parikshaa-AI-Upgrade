import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, hi = A[1], A[2], A[3]
w = arr(n, 1, hi)
print(n, q)
print(*w)
out = []
for _ in range(q):
    t = sum(rng.choice((-1, 0, 1)) * x for x in w)
    if t < 1 or rng.random() < 0.3:
        t = rng.randint(1, max(1, min(2 * 10**7, sum(w) + 2)))
    out.append(t)
print(*out)
