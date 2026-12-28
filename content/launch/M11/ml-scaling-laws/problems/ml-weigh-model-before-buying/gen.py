import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "small":
        k, g, r = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
        h = g * r
        row = [rng.randint(1, 20), h * k, rng.randint(1, 4), h, g, rng.randint(1, 20), rng.randint(0, 1), rng.randint(1, 9), rng.randint(1, 50), rng.choice([1, 2, 4]), rng.randint(1, 4)]
    else:
        g = rng.choice([1, 2, 4, 8, 16])
        h = g * rng.choice([1, 2, 4, 6])
        k = rng.choice([32, 64, 128, 96])
        while h * k > 20000:
            k //= 2
        d = h * k
        row = [rng.randint(30000, 300000), d, rng.randint(12, 200), h, g, min(100000, d * 8 // 3 + rng.randint(0, 200)), rng.randint(0, 1), rng.choice([2048, 8192, 131072, 1000000]), rng.randint(10 ** 12, 10 ** 14), rng.choice([1, 2, 4]), rng.randint(1, 1000)]
        if kind == "tied":
            row[6] = 1
    out.append(" ".join(map(str, row)))
print("\n".join(out))
