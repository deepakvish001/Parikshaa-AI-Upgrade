import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, big_n, big_v, kind = A[1], A[2], A[3], A[4]
n = rng.randint(1, big_n)
if kind == "even":
    n = 2 * rng.randint(1, max(1, big_n // 2))
if kind == "one":
    n = 1
if kind == "full":
    n = big_n - rng.randint(0, 3)
reqs = []
at = 0
for _ in range(m):
    if kind == "even" and rng.random() < 0.7:
        v = at + n // 2 + n * rng.randint(-3, 3)
    elif kind == "negative":
        v = -rng.randint(0, big_v)
    elif kind == "far":
        v = rng.choice([-1, 1]) * (big_v - rng.randint(0, 1000))
    elif kind == "same" and rng.random() < 0.6:
        v = at + n * rng.randint(-3, 3)
    else:
        v = rng.randint(-big_v, big_v)
    v = max(-big_v, min(big_v, v))
    at = v % n
    reqs.append(v)
print(n, m)
print(*reqs)
