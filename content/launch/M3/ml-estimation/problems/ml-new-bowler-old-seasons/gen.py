import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, balls, ahead, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = balls if kind == "full" else rng.randint(0, balls)
    m = ahead if kind == "full" else rng.randint(0, ahead)
    a, b = rng.randint(1, 60) / 10, rng.randint(1, 300) / 10
    w = min(n, int(n * rng.random() ** 2 + 0.5))
    if kind == "edge":
        n = rng.randint(0, 2)
        w = rng.choice([0, n])
        a, b = rng.randint(1, 15) / 10, rng.randint(1, 15) / 10
    if kind == "strong":
        a, b = rng.randint(1000, 10000) / 10, rng.randint(1000, 10000) / 10
    if kind == "full":
        w = int(n * rng.uniform(0.2, 0.8))
    middle = int(m * (a + w) / (a + b + n))
    k = max(0, middle + rng.randint(-2, 2))
    if kind == "edge":
        k = rng.randint(0, m + 1)
    out.append("%.1f %.1f %d %d %d %d" % (a, b, w, n, m, k))
print("\n".join(out))
