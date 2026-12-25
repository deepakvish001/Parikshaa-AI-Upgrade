import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, lo, hi, kind = A[1], A[2], A[3], A[4]
v = arr(n, lo, hi)
if kind == "sub":
    pick = [x for x in v if rng.random() < 0.5] or [v[-1]]
    t = sum(pick)
    while t > 20000:
        t -= pick.pop()
elif kind == "even":
    v = [2 * (x // 2) + 2 for x in v]
    t = min(19999, sum(v) // 2 | 1)
else:
    t = rng.randint(1, min(20000, sum(v)))
print(n, t)
print(*v)
