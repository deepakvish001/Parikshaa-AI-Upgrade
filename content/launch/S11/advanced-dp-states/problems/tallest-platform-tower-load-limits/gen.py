import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "ties", "zero", "equal"):
    n = rng.randint(1, 7)
else:
    n = 200
print(n)
for i in range(n):
    h = rng.randint(1, 50)
    if kind == "small":
        w, c = rng.randint(1, 9), rng.randint(0, 20)
    elif kind == "ties":
        w = rng.randint(1, 5)
        c = 10 - w
    elif kind == "zero":
        w, c = rng.randint(1, 4), rng.choice([0, 0, 3, 6])
    elif kind == "equal":
        w, c, h = 3, 6, 4
    elif kind == "allfit":
        w, c, h = rng.randint(1, 1000), 10**9, 50
    elif kind == "huge":
        w, c = rng.randint(10**8, 10**9), rng.randint(5 * 10**8, 10**9)
    elif kind == "heavy":
        w, c = rng.randint(10**7, 3 * 10**7), rng.randint(0, 10**9)
    elif kind == "one":
        w, c, h = 10**9, 0, 50
    elif kind == "chain":
        w, c, h = 1, i, 50
    else:
        w, c = rng.randint(1, 1000), rng.randint(0, 20000)
    print(w, c, h)
