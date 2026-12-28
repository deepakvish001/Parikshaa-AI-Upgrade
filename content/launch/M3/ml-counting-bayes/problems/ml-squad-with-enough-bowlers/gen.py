import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "near") else rng.randint(1, n)
    b = rng.randint(0, m)
    k = rng.randint(1, m)
    if kind == "tight":
        b = rng.randint(m // 2, m)
        k = rng.randint(max(1, m - b), m)
    if kind == "whole":
        k = m
    if kind == "near":
        k = rng.randint(m // 3, 2 * m // 3)
    middle = k * b // m
    wide = 2 + int((k * b * (m - b)) ** 0.5 / m)
    least = max(0, min(m, middle + rng.randint(-wide, wide)))
    if kind == "tight" and rng.random() < 0.4:
        least = max(0, k - (m - b) - rng.randint(0, 3))
    if kind == "mix":
        least = rng.randint(0, m)
    out.append("%d %d %d %d" % (m, b, k, least))
print("\n".join(out))
