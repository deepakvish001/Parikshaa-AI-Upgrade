import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    m = n if full else rng.randint(1, n)
    q = n if full else rng.randint(1, n)
    top = 10 ** 9 if full else rng.choice([6, 20, 1000])
    marks = [rng.randint(0, top) for _ in range(m)]
    if kind == "same":
        marks = [rng.choice(marks[:2]) for _ in range(m)]
    if kind == "sorted":
        marks.sort()
    steps = [rng.choice(marks) if rng.random() < 0.4 else rng.randint(0, top) for _ in range(q)]
    factor = rng.uniform(0.99, 0.9999) if full else rng.uniform(0.3, 0.97)
    if kind == "wide":
        marks = [x // 1000 for x in marks]
        factor = 0.9999
    span = rng.randint(max(1, top // 4), top)
    out += ["%d %d %.4f %.4f %.4f %d" % (m, q, rng.uniform(0.01, 5), factor, rng.uniform(0.2, 0.99), span)]
    out += [" ".join(map(str, marks)), " ".join(map(str, steps))]
print("\n".join(out))
