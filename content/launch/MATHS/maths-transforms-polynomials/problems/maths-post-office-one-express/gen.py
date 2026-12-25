import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = 998244353
c = [rng.randint(0, M - 1) for _ in range(n)]
e = [rng.randint(0, 999) for _ in range(n)]
if kind == "zeros":
    c = [0] * n
elif kind == "noexpress":
    e = [0] * n
elif kind == "ones":
    c, e = [1] * n, [1] * n
elif kind == "max":
    c, e = [M - 1] * n, [999] * n
elif kind == "small":
    c = [rng.randint(0, 2) for _ in range(n)]
    e = [rng.randint(0, 2) for _ in range(n)]
elif kind == "sparse":
    c = [rng.choice([0, 0, 0, x]) for x in c]
    e = [rng.choice([0, 0, 0, x]) for x in e]
elif kind == "lastonly":
    e = [0] * (n - 1) + [999]
elif kind == "firstonly":
    e = [7] + [0] * (n - 1)
elif kind == "pairs":
    c = [0] * n
    if n > 1:
        c[1] = rng.randint(1, M - 1)
print(n)
print(*c)
print(*e)
