import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    gate = rng.choice([0, 1439, 720, 1320, rng.randint(0, 1439)]) if kind != "night" else rng.choice([rng.randint(0, 60), rng.randint(1380, 1439)])
    out.append("%d %d" % (m, gate))
    for _ in range(m):
        y = rng.choice([1900, 2000, 2100, 1904, 2096]) if kind == "leap" else rng.randint(1900, 2100)
        leap = y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)
        size = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
        mo = rng.choice([1, 2, 3, 12]) if kind == "leap" else rng.randint(1, 12)
        d = rng.choice([1, size[mo - 1], rng.randint(1, size[mo - 1])])
        now = rng.randrange(1440)
        if kind == "night":
            now = (gate + rng.randint(-90, 90)) % 1440
        elif rng.random() < 0.2:
            now = (gate + rng.choice([719, 720, 721, 0])) % 1440
        out.append("%d %d %d %d %d" % (y, mo, d, now // 60, now % 60))
print("\n".join(out))
