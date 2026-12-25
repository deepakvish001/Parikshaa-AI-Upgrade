import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, big_day, big_n, kind = A[1], A[2], A[3], A[4]
n = rng.randint(1, big_n)
w = rng.randint(1, 7)
if kind == "monday":
    w = 1
if kind == "sunday":
    w = 7
if kind == "one":
    n = 1
if kind == "huge":
    n = 10**9 - rng.randint(0, 5)
days = []
for _ in range(q):
    if kind == "sundays":
        d = 7 * rng.randint(1, max(1, big_day // 7 - 1)) - w + 1
        d = max(1, d + rng.choice([-1, 0, 1]))
    elif kind in ("huge", "top"):
        d = max(1, big_day - rng.randint(0, 10**6))
    else:
        d = rng.randint(1, big_day)
    days.append(d)
print(n, w, q)
print(*days)
