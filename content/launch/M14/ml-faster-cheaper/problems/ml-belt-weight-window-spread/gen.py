import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long", "wide")
    a = n if full else rng.randint(1, n)
    c = q if full else rng.randint(1, q)
    base = 0 if kind in ("low", "wide") else rng.choice([1000000, 1999900, 1234567])
    wide = {"flat": 0, "tiny": 3}.get(kind, 10000)
    if kind == "step":
        x = [base * 100 + (0 if i < a // 2 else 10000) for i in range(a)]
    else:
        x = [base * 100 + rng.randint(0, wide) for _ in range(a)]
    if kind == "wide":
        x = [100 * rng.randint(0, 99) for _ in range(a)]
    left, right = [], []
    for _ in range(c):
        i, j = sorted((rng.randint(0, a - 1), rng.randint(0, a - 1)))
        if kind in ("long", "wide"):
            i, j = rng.randint(0, 200), a - 1 - rng.randint(0, 200)
        left.append(i)
        right.append(j)
    out += ["%d %d" % (a, c), " ".join("%d" % (v // 100) if kind == "wide" else "%d.%02d" % divmod(v, 100) for v in x), " ".join(map(str, left)), " ".join(map(str, right))]
print("\n".join(out))
