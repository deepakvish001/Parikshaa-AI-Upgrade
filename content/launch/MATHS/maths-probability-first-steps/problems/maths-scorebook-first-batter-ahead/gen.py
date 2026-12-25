import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
a = [rng.randint(0, 1000) for _ in range(n)]
b = [rng.randint(0, 1000) for _ in range(m)]
T = rng.randint(200, 1500)
if kind == "small":
    a = [rng.randint(0, 6) for _ in range(n)]
    b = [rng.randint(0, 6) for _ in range(m)]
    T = rng.randint(0, 12)
elif kind == "impossible":
    a = [min(x, 999) for x in a]
    T = max(a) + max(b) + 1
elif kind == "all":
    T = 0
elif kind == "top":
    T = max(a) + max(b)
elif kind == "equal":
    v = rng.randint(0, 5)
    a = [v] * n
    b = [v] * m
    T = 2 * v
elif kind == "never":
    a = [rng.randint(0, 400) for _ in range(n)]
    b = [rng.randint(400, 1000) for _ in range(m)]
elif kind == "huge":
    a = [rng.randint(900, 1000) for _ in range(n)]
    b = [rng.randint(0, 800) for _ in range(m)]
    T = 900
print(n, m, T)
print(*a)
print(*b)
