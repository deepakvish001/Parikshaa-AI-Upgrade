import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, mode = A[1], A[2], A[3]
top = A[4]


def slots(k):
    pts = sorted(rng.sample(range(top + 1), 2 * k))
    return [(pts[2 * i], pts[2 * i + 1]) for i in range(k)]


if mode == "one":
    need = 1
else:
    need = rng.randint(1, max(1, top // (n + m)))
print(n, m, need)
for k in (n, m):
    for s, e in slots(k):
        print(s, e)
