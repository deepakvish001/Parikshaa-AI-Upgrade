import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pool = {"zero": ["0", "-0", "0.0", "-0.0"], "nan": ["NaN", "1", "-1"], "mix": ["0", "-0", "NaN", "1", "1.0", "-1", "2.5", "Infinity", "-Infinity"], "wide": None}[kind]
print(n)
if pool is None:
    print(*[rng.choice(["NaN", "-0", "0", str(rng.randint(-1000000, 1000000)), "%.2f" % (rng.randint(-99999, 99999) / 100)]) if rng.random() < 0.3 else str(rng.randint(-50, 50)) for _ in range(n)])
else:
    print(*[rng.choice(pool) for _ in range(n)])
