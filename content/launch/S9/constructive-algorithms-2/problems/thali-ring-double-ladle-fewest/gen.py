import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
a = [rng.randrange(top + 1) for _ in range(n)]
if kind == "random":
    b = [rng.randrange(top + 1) for _ in range(n)]
elif kind == "same":
    b = a[:]
elif kind == "big":
    a = [0 if i % 2 == 0 else top for i in range(n)]
    b = [top - v for v in a]
    if n % 2 == 1:
        a[-1] = b[-1] = 0
        if sum(b[i] - a[i] for i in range(n)) % 2:
            b[-1] = 1
    else:
        b[-1] += sum((b[i] - a[i]) * (1 if i % 2 == 0 else -1) for i in range(n))
        if not 0 <= b[-1] <= top:
            a[-1], b[-1] = 0, 0
            gap = sum((b[i] - a[i]) * (1 if i % 2 == 0 else -1) for i in range(n))
            a[-1], b[-1] = max(0, -gap), max(0, gap)
            a[-1], b[-1] = min(a[-1], top), min(b[-1], top)
elif kind == "climb":
    half = top // 2
    x = [half // n * i for i in range(n)]
    a = [half] * n
    b = [a[i] + (x[i - 1] + x[i]) // 1 for i in range(n)]
    b = [min(top, v) for v in b]
    if n % 2 == 0:
        gap = sum((b[i] - a[i]) * (1 if i % 2 == 0 else -1) for i in range(n))
        for i in range(n):
            s = 1 if i % 2 == 0 else -1
            take = min(abs(gap), b[i])
            if take and s * gap > 0:
                b[i] -= take
                gap -= s * take
    elif sum(b[i] - a[i] for i in range(n)) % 2:
        b[0] -= 1
else:
    w = max(1, top // 8)
    x = [rng.randrange(-w, w + 1) for _ in range(n)]
    a = [2 * w + rng.randrange(w + 1) for _ in range(n)]
    b = [a[i] + x[i - 1] + x[i] for i in range(n)]
    if kind == "off":
        i = rng.randrange(n)
        b[i] += 1
print(n)
print(*a)
print(*b)
