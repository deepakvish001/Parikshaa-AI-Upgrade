import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "dense":
    start = rng.randint(-20, 20)
    a = list(range(start, start + n))
elif kind == "skew":
    a = list(range(-1000000, -1000000 + n - 1)) + [1000000] if n > 1 else [0]
elif kind == "powers":
    a = sorted({1000000 - (1 << i) for i in range(20)})[-n:]
    n = len(a)
elif kind == "ends":
    a = [-1000000 + i for i in range(n // 2)] + [1000000 - i for i in range(n - n // 2)][::-1]
else:
    a = sorted(rng.sample(range(-1000000, 1000001), n))
print(n)
print(*a)
