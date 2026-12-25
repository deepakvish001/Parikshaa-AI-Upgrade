import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**6
if kind == "small":
    d = rng.randint(0, 3)
    a = [rng.randint(0, 6) for _ in range(n)]
elif kind == "walk":
    d = rng.randint(2, 6) if n <= 50 else rng.randint(10, 50)
    a = []
    x = top // 2
    for _ in range(n):
        x += rng.randint(-2, 2)
        a.append(x)
elif kind == "climb":
    d = 3 if n <= 50 else 7
    a = [i * rng.choice([1, 1, 2]) for i in range(n)]
elif kind == "zero":
    d = 0
    a = [rng.randint(5, 6) for _ in range(n)]
elif kind == "tight":
    d = rng.randint(0, 1)
    a = [rng.randint(0, top) for _ in range(n)]
elif kind == "one":
    d = top
    a = [rng.randint(0, top) for _ in range(n)]
else:
    d = rng.randint(top // 3, top // 2)
    a = [rng.randint(0, top) for _ in range(n)]
print(n, q, d)
print(*a)
for _ in range(q):
    if kind in ("tight", "climb", "walk", "one") and n > 100 and rng.random() < 0.8:
        l = rng.randint(1, n // 20)
        r = rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    print(min(l, r), max(l, r))
