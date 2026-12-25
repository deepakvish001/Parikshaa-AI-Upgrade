import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
b = rng.randint(2, 60)
a = [rng.randint(1, 100) for _ in range(n)]
if kind == "ten":
    b = 10
    a = [rng.choice([1, 2, 4, 5, 25, 3, 8]) for _ in range(n)]
elif kind == "power":
    p = rng.choice([2, 3, 5])
    b = p ** rng.randint(2, 4)
    a = [p ** rng.randint(0, 3) * rng.choice([1, 7]) for _ in range(n)]
elif kind == "mixed":
    b = rng.choice([12, 18, 40, 72, 360])
    a = [rng.choice([1, 2, 3, 4, 5, 6, 9, 16]) for _ in range(n)]
elif kind == "prime":
    b = rng.choice([7, 13, 101])
    a = [rng.choice([b, b * b, b - 1, b + 1]) for _ in range(n)]
elif kind == "none":
    b = rng.choice([10, 21, 101])
    a = [rng.choice([1, 11, 13]) for _ in range(n)]
elif kind == "bigprime":
    b = 999999937
    a = [rng.choice([b, 1, 999999929]) for _ in range(n)]
elif kind == "twobig":
    p, q = 31607, 31601
    b = p * q
    a = [rng.choice([p * q, p * p, q, 1]) for _ in range(n)]
elif kind == "maxtwo":
    b = 2
    a = [2**29] * n
elif kind == "many":
    b = 223092870
    a = [b * rng.randint(1, 4) for _ in range(n)]
elif kind == "wide":
    b = rng.randint(10**8, 10**9)
    a = [rng.randint(1, 10**9) for _ in range(n)]
    for i in range(0, n, 2):
        a[i] = rng.choice([b, rng.randint(1, 10**9)])
print(n, b)
print(*a)
