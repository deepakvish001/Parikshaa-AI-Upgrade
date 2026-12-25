import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "equal":
    p, L = [7] * n, rng.choice([0, 3])
elif kind == "zero":
    p, L = [rng.randint(0, max(1, n // 2)) for _ in range(n)], 0
elif kind == "step":
    d = rng.randint(1, 3)
    p, L = [i * d for i in range(n)], d * rng.randint(0, 3)
    rng.shuffle(p)
elif kind == "wide":
    p, L = [rng.randint(0, 10**9) for _ in range(n)], 10**9
elif kind == "far":
    p, L = [i * 9000 for i in range(n)][::-1], rng.randint(0, 8999)
elif kind == "big":
    p, L = [rng.randint(0, 10**9) for _ in range(n)], rng.randint(10**4, 10**6)
elif kind == "half":
    p, L = [rng.randint(0, 10**9) for _ in range(n)], 5 * 10**8
else:
    L = rng.randint(0, 6)
    p = [rng.randint(0, 15) for _ in range(n)]
print(n, L)
print(*p)
