import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
for i in range(n):
    if kind == "small":
        row = (rng.randint(1, 3), rng.randint(1, 6), rng.randint(1, 6), rng.randint(-20, 10))
    elif kind == "bad":
        row = (rng.randint(1, 4), rng.randint(1, 3), rng.randint(1, 3), rng.randint(-60, -5))
    elif kind == "steep":
        row = (rng.randint(1, 3), rng.choice([1, 2, 20, 50]), rng.choice([1, 2, 20, 50]), rng.randint(-200, 100))
    elif kind == "falling":
        row = (n - i, rng.randint(1, 9), rng.randint(1, 9), rng.randint(-20, 20))
    elif kind == "one":
        row = (5, rng.randint(1, 9), rng.randint(1, 9), rng.randint(-50, 20))
    elif kind == "random":
        row = (rng.randint(1, 100000), rng.randint(1, 10000), rng.randint(1, 10000), rng.randint(-9999999, 999999))
    elif kind == "choosy":
        s = rng.randint(1, 10000)
        row = (i // 4 + rng.randint(1, 50), s, rng.randint(1, 10000), -rng.randint(1, 999999) - 700 * s)
    elif kind == "rich":
        row = (i + 1, rng.randint(9000, 10000), rng.randint(9000, 10000), rng.randint(900000, 999999))
    elif kind == "flat":
        row = (7, rng.randint(1, 10000), rng.randint(1, 10000), rng.randint(-999999, 9999))
    elif kind == "allbad":
        row = (rng.randint(1, 100), rng.randint(1, 3), rng.randint(1, 3), rng.randint(-9999999, -1000000))
    rows.append(row)
print(n)
for row in rows:
    print(*row)
