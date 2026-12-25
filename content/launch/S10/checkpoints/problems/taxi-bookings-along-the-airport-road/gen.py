import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, X, kind = A[1], A[2], A[3], A[4]
F = A[5] if len(A) > 5 else 10**6
rows = []
def ride(s, p, q, extra, f):
    e = s + max(1, abs(q - p)) + extra
    if e > T:
        s -= e - T
        e = T
    if s < 0:
        s, q = 0, p
        e = max(1, s + 1)
    rows.append((s, p, e, q, f))
if kind == "random":
    for i in range(n):
        ride(rng.randint(0, T - 1), rng.randint(0, X), rng.randint(0, X), rng.randint(0, 2), rng.randint(1, F))
elif kind == "tight":
    s, p = 0, rng.randint(0, X)
    for i in range(n):
        q = rng.randint(0, X) if rng.random() < 0.5 else p
        e = s + max(1, abs(q - p))
        if e > T:
            s, p = rng.randint(0, 3), rng.randint(0, X)
            q = p
            e = s + 1
        rows.append((s, p, e, q, rng.randint(1, F)))
        nxt = rng.randint(0, X)
        s, p = e + abs(nxt - q) - (1 if rng.random() < 0.15 and nxt != q else 0), nxt
        if s >= T:
            s = rng.randint(0, T // 2)
elif kind == "chain":
    step = max(1, T // n)
    for i in range(n):
        x = min(X, i % 2)
        rows.append((i * step, x, i * step + 1, x, F))
elif kind == "same":
    for i in range(n):
        rows.append((1, 1, 2, 1, rng.randint(1, F)))
elif kind == "far":
    for i in range(n):
        x = 0 if rng.random() < 0.5 else X
        ride(rng.randint(0, T - 1), x, x, 0, rng.randint(1, F))
else:
    for i in range(n):
        s = rng.randint(0, max(0, T - 2))
        p = rng.randint(0, X)
        ride(s, p, p, 0, rng.randint(1, F) if i % 50 else F)
rng.shuffle(rows)
print(len(rows))
for row in rows:
    print(*row)
