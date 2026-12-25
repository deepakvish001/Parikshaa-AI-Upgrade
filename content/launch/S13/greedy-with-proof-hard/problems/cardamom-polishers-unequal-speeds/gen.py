import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, hours, fast, most, dear = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
T = hours
speeds = [rng.randint(1, fast) for _ in range(m)]
if kind == "samespeed":
    speeds = [fast] * m
elif kind == "powers":
    speeds = [max(1, fast >> j) for j in range(m)]
elif kind == "onefast":
    speeds = [fast] + [rng.randint(1, max(1, fast // 5)) for _ in range(m - 1)]
elif kind == "max":
    speeds = [fast] * m
total = sum(speeds) * T
lots = []
for i in range(n):
    p, v = rng.randint(1, most), rng.randint(1, dear)
    if kind in ("fit", "powers", "onefast"):
        # the lots together are about as large as all machines can do
        p = rng.randint(1, max(1, 2 * total // n))
    elif kind == "smallfirst":
        # the dearest lots are small, later ones large
        p = max(1, (i + 1) * 2 * total // (n * n))
        v = max(1, dear - i * dear // n)
    elif kind == "largefirst":
        p = max(1, (n - i) * 2 * total // (n * n))
        v = max(1, dear - i * dear // n)
    elif kind == "flat":
        v = dear
    elif kind == "tiny":
        p = rng.randint(1, max(1, total // (3 * n)))
    elif kind == "max":
        p, v = most, dear - rng.randint(0, 1)
    lots.append((min(10**8, p), v))
rng.shuffle(lots)
rng.shuffle(speeds)
print(n, m, T)
print(*speeds)
for lot in lots:
    print(*lot)
