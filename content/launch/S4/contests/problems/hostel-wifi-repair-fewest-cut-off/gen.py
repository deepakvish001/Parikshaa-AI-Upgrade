import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
d = rng.randint(1, T)
times = []
if kind in ("short", "rand", "zero"):
    d = rng.randint(1, max(1, T // 3))
for i in range(n):
    a, b = rng.randrange(T), rng.randrange(T)
    if kind == "short":
        b = min(T - 1, a + rng.randrange(max(1, T // 8)))
    times.append((min(a, b), max(a, b)))
if kind == "zero":
    d = max(1, T // 5)
    times = []
    for i in range(n):
        a = rng.randrange(d + 1, T) if d + 1 < T else T - 1
        times.append((a, min(T - 1, a + rng.randrange(max(1, T // 6)))))
if kind == "gap":
    d = max(1, T // 10)
    g = rng.randrange(0, T - d + 1)
    times = []
    for i in range(n):
        if (i % 2 == 0 and g > 0) or g + d >= T:
            a = rng.randrange(max(1, g))
            times.append((a, max(a, g - 1)))
        else:
            a = g + d
            times.append((a, rng.randrange(a, T)))
if kind == "full":
    d = T
if kind == "one":
    d = 1
if kind == "chain":
    d = max(1, T // (2 * n + 2))
    step = max(1, T // (n + 1))
    times = [(min(T - 1, i * step), min(T - 1, i * step + step - 1)) for i in range(n)]
    rng.shuffle(times)
if kind == "late":
    d = max(1, T // 4)
    times = []
    for i in range(n):
        a = rng.randrange(0, max(1, T // 2))
        times.append((a, rng.randrange(a, max(a + 1, T - d - 1))))
print(n, T, d)
for a, b in times:
    print(a, b)
