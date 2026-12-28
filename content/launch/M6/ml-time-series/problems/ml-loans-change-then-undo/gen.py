import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    s = rng.randint(1, m - 1)
    h = rng.randint(1, 12)
    if kind == "full":
        s, h = rng.choice([7, 30, 365]), 5000 // t
    if kind == "short":
        s = m - 1
    if kind == "far":
        s = rng.randint(1, min(3, m - 1))
        h = 5000 // t if n > 100 else rng.randint(4 * s, 4 * s + 6)
    base = [rng.randint(0, 40) for _ in range(s)]
    y = [min(100000, max(0, base[i % s] + 2 * (i // s) + rng.randint(-3, 3) + 20)) for i in range(m)]
    if kind == "full":
        y = [rng.randint(0, 100000) for i in range(m)]
    if kind == "zero":
        c = ["0"] * h
    else:
        big = 100 if kind == "far" and n > 100 else 500
        c = ["%.2f" % (rng.randint(-big, big) / 100) for _ in range(h)]
    out += ["%d %d %d" % (m, s, h), " ".join(map(str, y)), " ".join(c)]
print("\n".join(out))
