import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
bits = 4 if n <= 14 else 30
top = (1 << bits) - 1
L = rng.randint(0, top)
if kind == "zero":
    L = 0
elif kind == "full":
    L = top
elif kind in ("near", "low", "big", "greedy"):
    L = rng.randint(1 << (bits - 1), top)
code = [rng.randint(0, top) for _ in range(n)]
strength = arr(n, 1, 20 if n <= 14 else 10**9)
if kind in ("near", "big"):
    free = [b for b in range(bits) if L >> b & 1]
    b = rng.choice(free)
    mask = (L ^ (1 << b)) | ((1 << b) - 1)
    code = [rng.randint(0, top) & (mask if rng.random() < 0.7 else L) for _ in range(n)]
    if kind == "big":
        strength = [10**9] * n
elif kind == "low":
    code = [rng.randint(0, L) for _ in range(n)]
elif kind == "greedy":
    code = [rng.randint(0, (1 << (bits - 1)) - 1) for _ in range(n)]
    code[0] = 1 << (bits - 1)
    L = 1 << (bits - 1)
    if n > 1:
        code[1] = L
    strength[0] = 20 if n <= 14 else 10**9
elif kind == "allfit":
    L = top
    strength = [10**9] * n
print(n, L)
print(*code)
print(*strength)
