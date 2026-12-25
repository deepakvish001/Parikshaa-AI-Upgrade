import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
full = (1 << 20) - 1
def mask(bits, p):
    return sum(1 << b for b in bits if rng.random() < p)
if kind == "random":
    a = [mask(range(3), 0.6) for _ in range(n)]
elif kind == "dense":
    a = [mask(range(4), 0.85) for _ in range(n)]
elif kind == "high":
    a = [mask(range(15, 20), 0.6) for _ in range(n)]
elif kind == "zeros":
    a = [0] * n
elif kind == "full":
    a = [full] * n
elif kind == "chain":
    a = [(1 << (i % 3)) | (1 << ((i + 1) % 3)) for i in range(n)]
    for i in range(n):
        if rng.random() < 0.15:
            a[i] = 0
elif kind == "tie":
    size = rng.randint(1, 4)
    a = []
    while len(a) < n:
        b = rng.choice([0, 1, 2, 5, 19])
        a += [1 << b] * size + [0]
    a = a[:n]
elif kind == "single":
    a = [1 << rng.choice([0, 19]) for _ in range(n)]
elif kind == "wide":
    a = [rng.randint(0, full) for _ in range(n)]
elif kind == "long_high":
    a = [(1 << 19) | mask(range(19), 0.5) for _ in range(n)]
elif kind == "gap":
    a = [full] * n
    a[n // 2] = 0
elif kind == "move":
    third = n // 3
    a = [3] * third + [6] * third + [12] * (n - 2 * third)
print(n)
print(*a)
