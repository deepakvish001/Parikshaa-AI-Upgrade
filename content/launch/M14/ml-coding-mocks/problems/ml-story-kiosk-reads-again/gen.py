import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    if kind == "small":
        h = rng.randint(1, 4)
        row = [rng.randint(1, 3), h * rng.randint(1, 4), h, rng.randint(1, h), rng.randint(1, 20), rng.randint(1, 60), rng.randint(1, 8), rng.randint(1, top), rng.randint(1, top)]
    elif kind == "tie":
        h = rng.choice([1, 2])
        d = h * rng.randint(1, 4)
        g = rng.randint(1, h)
        s = d // h * g
        row = [rng.randint(1, 2), d, h, g, d + s, rng.choice([1, 2 * (d + s)]), rng.randint(1, 8), rng.randint(1, top), rng.randint(1, top)]
    elif kind == "one":
        h = rng.randint(1, 5)
        row = [rng.randint(1, 3), h * rng.randint(1, 5), h, 1, rng.randint(1, 30), rng.randint(1, 30), rng.randint(1, 8), rng.randint(1, top), 1]
    elif kind == "words":
        h = rng.randint(1, 3)
        row = [1, h * rng.randint(1, 3), h, rng.randint(1, h), rng.randint(1, 5), rng.randint(100, 2000), 2, rng.randint(1, top), rng.randint(1, top)]
    else:
        h = rng.choice([8, 16, 25, 40, 100, 200])
        d = h * rng.randint(20000 // h // 2, 20000 // h)
        row = [rng.randint(50, 200), d, h, rng.choice([1, h // 4, h]), rng.randint(1, 100000), rng.randint(1000, 500000), rng.randint(1, 8), rng.randint(1, top), rng.randint(top // 2, top)]
    out.append(" ".join(map(str, row)))
print("\n".join(out))
