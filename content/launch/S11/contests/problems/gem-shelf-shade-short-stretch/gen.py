import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = (1 << 30) - 1
if kind == "small":
    bits = rng.randint(1, 4)
    a = [rng.randint(0, (1 << bits) - 1) for _ in range(n)]
    t = rng.randint(1, (1 << bits) - 1)
elif kind == "units":
    bits = rng.randint(2, 5)
    a = [rng.choice([0, 1 << rng.randrange(bits)]) for _ in range(n)]
    t = rng.randint(1, (1 << bits) - 1)
elif kind == "chain":
    bits = rng.randint(2, 5)
    a = [(3 << rng.randrange(bits)) & ((1 << bits) - 1) for _ in range(n)]
    t = rng.randint(1, (1 << bits) - 1)
elif kind == "random":
    a = [rng.randint(0, top) for _ in range(n)]
    t = rng.randint(1, top)
elif kind == "impossible":
    a = [rng.randint(0, top // 2) * 2 for _ in range(n)]
    t = rng.randint(0, top // 2) * 2 + 1
elif kind == "ends":
    a = [rng.randint(0, (1 << 20) - 1) * 2 for _ in range(n)]
    a[0] = 1 << 29
    a[-1] = 1 << 28
    t = (1 << 29) | (1 << 28)
elif kind == "middle":
    a = [rng.randint(0, (1 << 20) - 1) for _ in range(n)]
    i, j = n // 4, 3 * n // 4
    a[i] = (1 << 29) | 5
    a[j] = (1 << 29) | 9
    t = a[i] ^ a[j]
    a = [x if k in (i, j) else x & ~15 for k, x in enumerate(a)]
else:
    a = [1 << (i % 30) for i in range(n)]
    t = top
print(n, t)
print(*a)
