import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    name = rng.choice(["float16", "float32", "float64"])
    if kind == "small":
        h = rng.randint(1, 4)
        row = [rng.randint(1, 4), h, rng.randint(1, 4), rng.randint(1, 9), h * rng.randint(1, 5)]
    elif kind == "one":
        # one head: the size of a head is d
        row = [rng.randint(1, 9), 1, rng.randint(1, 9), rng.randint(1, 50), rng.randint(1, 50)]
    elif kind == "real":
        h = rng.choice([4, 8, 12, 16, 32])
        row = [rng.randint(1, 64), h, rng.randint(2, 48), rng.randint(100, 9000), h * 64]
    else:
        h = rng.randint(90, 128)
        row = [rng.randint(900, 1024), h, rng.randint(100, 128), rng.randint(900000, 1000000), h * rng.randint(400, 512)]
    out.append(" ".join(map(str, row)) + " " + name)
print("\n".join(out))
