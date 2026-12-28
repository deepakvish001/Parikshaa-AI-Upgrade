import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = r if kind == "full" else rng.randint(1, r)
    if kind == "zero" and rng.random() < 0.4:
        s = [0] * m
    elif kind == "equal":
        s = [rng.randint(1, 9)] * m
    elif kind == "exact":
        # squares that add up to 100, so whole percents are met exactly
        s = list(rng.choice([[8, 4, 4, 2], [6, 6, 4, 2, 2, 2], [7, 7, 1, 1], [9, 3, 3, 1], [5, 5, 5, 5], [6, 8], [10], [8, 6, 0]]))
        m = len(s)
    elif kind == "full":
        s = [rng.randint(1, 1000) for _ in range(m)]
    else:
        s = [rng.randint(0, 30) for _ in range(m)]
    s.sort(reverse=True)
    m = max(m, 1)
    other = m + rng.choice([0, 1, 3, rng.randint(0, 20), rng.randint(0, 90000)])
    n, d = (m, other) if rng.random() < 0.5 else (other, m)
    if n < 2:
        n, d = max(2, other), 1
    percent = 100 if kind == "full" and rng.random() < 0.5 else rng.randint(1, 100)
    if kind == "exact":
        run = [sum(x * x for x in s[:i + 1]) for i in range(m)]
        percent = rng.choice(run)
    out += ["%d %d %d" % (n, d, percent), " ".join(map(str, s))]
print("\n".join(out))
