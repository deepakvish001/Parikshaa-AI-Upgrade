import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "onelane", "zero"):
    n = rng.randint(1, A[2])
    k = rng.randint(1, 6)
    lanes = 1 if kind == "onelane" else 3
    rows = [(k * rng.randint(1, 3) if kind == "zero" else rng.randint(1, 15), rng.randint(1, lanes)) for _ in range(n)]
else:
    n = 9 * 10**4
    if kind == "onelanebig":
        k = 7
        rows = [(rng.randint(1, 10**5), 5) for i in range(n)]
    elif kind == "two":
        k = 7
        rows = [(7 * rng.randint(1, 14000), 1 + i % 2) for i in range(n)]
    elif kind == "distinct":
        k = 10**5
        rows = [(rng.randint(1, 10**5), rng.randint(1, 1000)) for i in range(n)]
    elif kind == "alllanes":
        k = 1
        rows = [(rng.randint(1, 10**5), 1 + i % 1000) for i in range(n)]
    else:
        k = A[2]
        rows = [(rng.randint(1, 10**5), rng.randint(1, 50)) for _ in range(n)]
print(n, k)
for q, g in rows:
    print(q, g)
