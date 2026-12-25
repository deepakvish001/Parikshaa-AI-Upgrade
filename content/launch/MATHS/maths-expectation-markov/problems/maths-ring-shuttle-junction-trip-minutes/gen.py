import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
print(n, k)
if kind == "front":
    j = list(range(1, k + 1))
elif kind == "back":
    j = list(range(n - k + 1, n + 1))
else:
    j = sorted(rng.sample(range(1, n + 1), k))
print(*j)
for i in range(n):
    a = rng.randint(0, 99)
    b = rng.randint(0, 99 - a)
    h = rng.randint(1, k)
    if kind == "long":
        a = rng.randint(90, 99)
        b = 99 - a
    elif kind == "nolink":
        b = 0
    elif kind == "links":
        a, b = 0, rng.randint(50, 99)
    elif kind == "ride":
        a, b = 99, 0
    elif kind == "stop" and rng.random() < 0.5:
        a, b = 0, 0
    elif kind == "one":
        h = 1
    print(a, b, h)
