import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind in ("full", "back") else rng.randint(1, size)
    k = size if kind in ("full", "back", "one") else rng.randint(1, size)
    if kind == "one":
        n = 1
    temps = [rng.randint(900, 1100) for _ in range(n)]
    if kind == "back":
        beds = [n - (i % n) for i in range(k)]
    elif kind == "few":
        pick = [rng.randint(1, n) for _ in range(2)]
        beds = [rng.choice(pick) for _ in range(k)]
    else:
        beds = [rng.randint(1, n) for _ in range(k)]
    print(n, k)
    print(*temps)
    print(*beds)
