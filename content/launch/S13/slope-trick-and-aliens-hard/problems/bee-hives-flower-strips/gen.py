import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
a = arr(n, 0, top)
lo, hi = [], []
x = rng.randint(0, top // 2)  # a hidden plan that keeps the strips possible
half = top // 2
for i in range(n - 1):
    y = rng.randint(0, top - x) if kind != "calm" else rng.randint(0, half)
    if kind in ("zeros", "zerosfull"):
        y = 0 if i % 2 else rng.randint(0, top)
        x = min(x, top - y)
    s = min(top, x + y)
    y = s - x
    room = rng.randint(0, max(1, top // 8)) if kind != "exact" else 0
    if kind == "loose":
        room = half
    lo.append(max(0, s - room))
    hi.append(min(top, s + (room if kind not in ("zeros", "zerosfull") else 0)))
    x = y
if kind == "random":
    pairs = [sorted((rng.randint(0, top), rng.randint(0, top))) for _ in range(n - 1)]
    lo, hi = [p[0] for p in pairs], [p[1] for p in pairs]
elif kind == "drain":
    a = [top] * n
    hi = [rng.randint(0, max(1, top // 10)) for _ in range(n - 1)]
    lo = [0] * (n - 1)
elif kind == "fill":
    a = [0] * n
    lo = [rng.randint(half, top) for _ in range(n - 1)]
    hi = [top] * (n - 1)
elif kind == "swing":
    a = [top if i % 2 else 0 for i in range(n)]
elif kind == "wave":
    a = [top if i // 2 % 2 else 0 for i in range(n)]
    lo = [half] * (n - 1)
    hi = [half] * (n - 1)
elif kind == "zerosfull":
    a = [top] * n
elif kind == "late":
    lo = [half] * (n - 1)
    hi = [half] * (n - 1)
    if n > 2:
        lo[-1] = hi[-1] = top
        lo[0] = hi[0] = 0 if n % 2 == 0 else top
        if n % 2 and n > 3:
            lo[1] = hi[1] = 0
print(n)
print(*a)
if n > 1:
    print(*lo)
    print(*hi)
