import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
n = 1 if kind == "one" else rng.randint(2, 4) if q <= 20 else 100
hi = 10 if q <= 20 else 100000
print(n, q)
for i in range(n):
    print("cam%d" % (i + 1), rng.randint(0, hi))
count = n
for k in range(q):
    r = rng.randint(1, 10)
    c = rng.randint(1, count)
    if r <= 6:
        print(1, c, rng.randint(1, max(1, hi // (1 if kind == "tight" else 4))))
    elif r <= 8 or kind == "one":
        print(2, c)
    else:
        count += 1
        print(3, c, "copy%d" % count)
