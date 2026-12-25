import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, k, kind = A[1], A[2], A[3]
s = [rng.randint(1, 10**9) for _ in range(m)]
if kind == "small":
    s = [rng.randint(1, 3) for _ in range(m)]
elif kind == "equal":
    s = [rng.choice([1, 10**9, 500])] * m
elif kind == "falling":
    s = sorted(rng.sample(range(1, 10**9 + 1), m), reverse=True)
elif kind == "rising":
    s = sorted(rng.sample(range(1, 10**9 + 1), m))
elif kind == "cluster":
    base = 10**9 - 200
    s = [base + rng.randint(0, 100) for _ in range(m)]
elif kind == "fallties":
    s = sorted((rng.randint(1, 10**9) // 1000 * 1000 + 1 for _ in range(m)), reverse=True)
elif kind == "two":
    s = [rng.choice([999999999, 10**9]) for _ in range(m)]
elif kind == "ones":
    s = [rng.choice([1, 1, 2]) for _ in range(m)]
elif kind == "cheaplast":
    s = [rng.randint(10**6, 10**9) for _ in range(m)]
    for j in range(k):
        s[m - 1 - j] = rng.randint(1, 1000)
print(m, k)
print(*s)
