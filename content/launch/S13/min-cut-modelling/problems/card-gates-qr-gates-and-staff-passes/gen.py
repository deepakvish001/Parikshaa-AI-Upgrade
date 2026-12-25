import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, total, top, kind = A[1], A[2], A[3], A[4], A[5]
card = [rng.randint(0, top) for _ in range(n)]
qr = [rng.randint(0, top) for _ in range(n)]
sizes = [1] * m
for _ in range(max(0, total - m)):
    j = rng.randrange(m) if m else 0
    if m and sizes[j] < n:
        sizes[j] += 1
companies = []
low = max(1, top // 4)
for j in range(m):
    k = sizes[j]
    stops = rng.sample(range(1, n + 1), k)
    p, q = rng.randint(0, low), rng.randint(0, low)
    r = rng.randint(0, max(1, low * k // 3))
    if kind == "nodouble":
        r = top
    if kind == "cheapdouble":
        p, q, r = rng.randint(low, top), rng.randint(low, top), rng.randint(0, low)
    if kind == "window":
        a = rng.randint(1, n - k + 1)
        stops = list(range(a, a + k))
        p = q = rng.randint(1, low)
        r = rng.randint(1, max(1, p * k // 2))
    if kind == "huge":
        p = q = r = top
    if kind == "oneside":
        p, q = (top, rng.randint(0, 2)) if rng.random() < 0.5 else (rng.randint(0, 2), top)
    if kind == "blocks":
        # each block of stations wants to change together
        a = j * n // m
        k = max(1, (j + 1) * n // m - a)
        stops = [x + 1 for x in range(a, min(n, a + k))]
        p, q, r = top, top, top * 2
        for x in stops:
            card[x - 1], qr[x - 1] = 0, max(1, top // 9)
        card[stops[0] - 1], qr[stops[0] - 1] = top * 2 // 2, 0
    companies.append([min(p, 10**9), min(q, 10**9), min(r, 10**9), len(stops)] + stops)
if kind == "huge":
    card = [max(0, top - rng.randint(0, 5)) for _ in range(n)]
    qr = [max(0, top - rng.randint(0, 5)) for _ in range(n)]
print(n, m)
print(*card)
print(*qr)
for c in companies:
    print(*c)
