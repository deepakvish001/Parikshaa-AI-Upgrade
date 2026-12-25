import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    hi = 3 if kind == "small" else 1000
    s, a, b = (rng.randint(-hi, hi) for _ in range(3))
    t, c, f = rng.randint(0, 2), rng.randint(0, 2), rng.randint(0, 1)
    if kind == "returns":
        t, f = rng.choice([1, 2]), 0
        c = 1
    if kind == "errors":
        t, c, f = 2, 2, 0
    if kind == "swallow":
        t, c, f = 2, 2, 1
    if kind == "plain":
        t = 0
    if kind == "max":
        s, a, b = (rng.choice([-1000, 1000]) for _ in range(3))
    print(s, t, c, f, a, b)
