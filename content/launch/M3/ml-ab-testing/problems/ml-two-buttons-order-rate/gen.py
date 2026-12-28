import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    a, b = rng.randint(1, n), rng.randint(1, n)
    if kind == "uneven":
        a, b = rng.randint(max(1, n // 2), n), rng.randint(1, max(1, n // 50))
        if rng.random() < 0.5:
            a, b = b, a
    base = rng.choice([0.02, 0.1, 0.3, 0.5, 0.9])
    other = min(1.0, max(0.0, base + rng.gauss(0, 1.5) * (base * (1 - base) * (1 / a + 1 / b)) ** 0.5))
    x = min(a, max(0, round(a * base)))
    y = min(b, max(0, round(b * other)))
    if kind == "small":
        x, y = rng.randint(0, a), rng.randint(0, b)
    if kind == "ends":
        x, y = rng.choice([0, a]), rng.choice([0, b])
    out.append("%d %d %d %d" % (x, a, y, b))
print("\n".join(out))
