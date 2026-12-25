import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pools = {"mix": ["0", "-0", "NaN", "1", "-1", "5"], "zeros": ["0", "-0"], "nan": ["NaN", "0", "7"], "nonan": ["0", "1", "2"], "same": ["NaN"], "minus": ["-0"], "big": [str(rng.randint(-1000, 1000)) for _ in range(50)] + ["NaN", "-0"]}
pool = pools[kind]
print(n)
print(*[rng.choice(pool) for _ in range(n)])
