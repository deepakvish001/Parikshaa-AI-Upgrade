import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = ["POSTCARD", "LETTER", "PARCEL"]
print(n)
for _ in range(n):
    name = rng.choice(names)
    g = rng.randint(1, 500)
    if kind == "exact":
        g = 100 * rng.randint(1, 5)
    elif kind == "over":
        g = 100 * rng.randint(0, 5) + 1
    elif kind == "max":
        g = 100000 - rng.randint(0, 100)
    elif kind == "bad":
        name = rng.choice(names + ["letter", "Parcel", "POST", "PARCELS", "NONE"])
    elif kind == "one":
        name = "PARCEL"
    print(name, g)
