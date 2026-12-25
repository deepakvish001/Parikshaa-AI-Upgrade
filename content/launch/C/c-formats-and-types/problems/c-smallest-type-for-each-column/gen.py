import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, total, kind = A[1], A[2], A[3]
edges = [0, 127, 128, 255, 256, 32767, 32768, 65535, 65536, 2147483647, 2147483648, 4294967295, 4294967296,
         -1, -128, -129, -32768, -32769, -2147483648, -2147483649, 9223372036854775807, -9223372036854775808]
m = min(m, total)
sizes = [1] * m
for _ in range(total - m):
    sizes[rng.randrange(m)] += 1
print(m)
for k in sizes:
    if kind == "small":
        col = [rng.randint(-200, 300) for _ in range(k)]
    elif kind == "pos":
        col = [rng.randint(0, rng.choice([255, 65535, 4294967295])) for _ in range(k)]
    elif kind == "wide":
        col = [rng.randint(-9223372036854775808, 9223372036854775807) for _ in range(k)]
    elif kind == "one":
        e = rng.choice(edges)
        col = [e] * k
    else:
        col = [rng.choice(edges) if rng.randint(1, 3) == 1 else rng.randint(0, 100) for _ in range(k)]
    print(k, *col)
