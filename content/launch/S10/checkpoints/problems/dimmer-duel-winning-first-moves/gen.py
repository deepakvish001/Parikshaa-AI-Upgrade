import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
def g(x):
    while x & 1:
        x >>= 1
    return x >> 1
if kind == "random":
    a = [rng.randint(1, top) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "pairs":
    half = [rng.randint(1, top) for _ in range(n // 2)]
    a = half + half + ([rng.randint(1, top)] if n % 2 else [])
elif kind == "shape":
    a = [max(1, min(top, (2 * rng.randint(0, 3) + 1) * 2 ** rng.randint(0, 62) - 1)) for _ in range(n)]
elif kind == "zero":
    a = [rng.randint(1, top) for _ in range(n - 1)]
    total = 0
    for x in a:
        total ^= g(x)
    last = 2 * total if total else 1
    a.append(last if last <= top else 1)
elif kind == "big":
    a = [top - rng.randint(0, 9) for _ in range(n)]
else:
    a = [rng.choice([1, 2, 3, 4, 5, 7, 8, 9]) for _ in range(n)]
rng.shuffle(a)
print(len(a))
print(*a)
