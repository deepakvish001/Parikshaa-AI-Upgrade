import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, bits = A[2], A[3]
top = (1 << bits) - 1
def small():
    return rng.randint(0, top)
keys = []
if kind == "mix":
    keys = [small() for _ in range(n)]
    a, b = small(), small()
elif kind == "zero":
    keys = [small() for _ in range(n)]
    a, b = 0, rng.randint(1, max(1, top))
elif kind == "basis":
    pool = [small() for _ in range(3)]
    keys = [rng.choice(pool + [0]) if rng.random() < 0.8 else small() for _ in range(n)]
    a, b = pool[0] ^ pool[1], rng.choice([0, pool[2], small()])
elif kind == "same":
    keys = [small() for _ in range(n)]
    a = small()
    b = a
elif kind == "units":
    keys = [1 << rng.randrange(bits) for _ in range(n)]
    a, b = top, rng.choice([0, 1])
elif kind == "once":
    keys = [0] * n
    a, b = 0, top
elif kind == "far":
    keys = [1 << rng.randrange(bits - 1) for _ in range(n)]
    keys[0] = 1 << (bits - 1)
    a, b = 1 << (bits - 1), 0
else:
    keys = [1] * n
    for i in range(rng.randint(0, 2)):
        keys[rng.randrange(max(1, n // 50))] = top
    a, b = top, rng.choice([0, 1, top - 1])
print(n, a, b)
print(*keys)
