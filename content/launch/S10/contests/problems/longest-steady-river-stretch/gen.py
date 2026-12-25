import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, d, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    h = arr(n, 0, min(10**6, 3 * d + 3))
elif kind == "walk":
    h, x = [], 500000
    for _ in range(n):
        x += rng.randint(-1, 1) * rng.randint(1, max(1, d // 2))
        x = max(0, min(10**6, x))
        h.append(x)
elif kind == "flat":
    h = [rng.randint(0, 10**6)] * n
elif kind == "ramp":
    step = max(1, (d + 1) // rng.randint(2, 5))
    h = [min(10**6, i * step) for i in range(n)]
elif kind == "fall":
    step = max(1, (d + 1) // rng.randint(2, 5))
    h = [max(0, 10**6 - i * step) for i in range(n)]
elif kind == "saw":
    p = rng.randint(2, 7)
    h = [(i % p) * max(1, d // max(1, p - 2)) for i in range(n)]
elif kind == "spikes":
    h = [10] * n
    for _ in range(max(1, n // rng.randint(3, 12))):
        h[rng.randrange(n)] = 10 + d + 1
elif kind == "blocks":
    h = []
    while len(h) < n:
        v = rng.choice([0, d // 2 + 1, d + 1, 2 * d + 2])
        h += [min(10**6, v)] * rng.randint(1, max(1, n // 6))
    h = h[:n]
print(n, q, d)
print(*h)
for _ in range(q):
    mode = rng.randrange(6)
    if mode == 0:
        l, r = 1, n
    elif mode == 1:
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(n - n // 10 if n >= 10 else l, n)
        r = max(l, r)
    elif mode == 2:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 5))
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r)
