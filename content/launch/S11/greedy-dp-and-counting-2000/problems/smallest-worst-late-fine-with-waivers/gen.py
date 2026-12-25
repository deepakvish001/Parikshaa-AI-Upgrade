import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
files = []
if kind in ("rand", "none", "all", "one", "ties"):
    for _ in range(n):
        t = rng.randint(1, 6)
        d = rng.randint(0, 3 * n)
        w = rng.randint(1, 6)
        if kind == "ties":
            t, w = rng.choice([2, 3]), 2
        files.append((t, d, w))
    k = {"none": 0, "all": n, "one": 1}.get(kind, rng.randint(0, max(1, n // 2)))
elif kind == "rates":
    # short files with huge rates and long files with tiny rates
    for _ in range(n):
        if rng.random() < 0.5:
            files.append((rng.randint(1, 3), rng.randint(0, 3 * n), rng.randint(20, 30)))
        else:
            files.append((rng.randint(8, 12), rng.randint(0, 3 * n), 1))
    k = rng.randint(1, max(1, n // 3))
elif kind == "zero_due":
    files = [(rng.randint(1, 9), 0, rng.randint(1, 9)) for _ in range(n)]
    k = rng.randint(0, n // 2)
elif kind == "big":
    files = [(rng.randint(5000, 10000), rng.randint(0, 1000), rng.randint(5000, 10000)) for _ in range(n)]
    k = rng.randint(0, 5)
elif kind == "max":
    files = [(10000, 0, 10000) for _ in range(n)]
    k = 0
elif kind == "loose":
    files = [(rng.randint(1, 10000), rng.randint(10**8, 10**9), rng.randint(1, 10000)) for _ in range(n)]
    k = rng.randint(0, 10)
else:
    top = 3000 * n
    files = [(rng.randint(1, 10000), rng.randint(0, top), rng.randint(1, 10000)) for _ in range(n)]
    k = rng.randint(0, n // 5)
print(n, k)
for f in files:
    print(*f)
