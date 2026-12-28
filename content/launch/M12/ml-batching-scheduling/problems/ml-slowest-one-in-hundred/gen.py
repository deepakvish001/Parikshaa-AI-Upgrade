import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, m, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "huge")
    a, b, c = (s, m, q) if full else (rng.randint(1, s), rng.randint(1, m), rng.randint(1, q))
    values, v = [], 0
    for _ in range(b):
        v += rng.randint(1, 100000 if full else 50)
        values.append(v)
    rows = []
    for i in range(a):
        top = 10**9 if kind == "huge" else rng.choice([1, 5, 30])
        row = [rng.randint(0, top) for _ in range(b)]
        if kind == "idle" and rng.random() < 0.5:
            row = [0] * b
        if kind == "slow" and i == a - 1:
            row = [0] * (b - 1) + [rng.randint(1, 4)]
        rows.append(row)
    if kind == "hundred":
        rows = [[0] * b for _ in range(a)]
        for _ in range(100):
            rows[rng.randrange(a)][rng.randrange(b)] += 1
    if not any(map(any, rows)):
        rows[0][rng.randrange(b)] = 1
    ps = [rng.randint(1, 100) for _ in range(c)]
    if c >= 3:
        ps[:3] = [50, 95, 99]
    out += ["%d %d %d" % (a, b, c), " ".join(map(str, values))] + [" ".join(map(str, r)) for r in rows] + [" ".join(map(str, ps))]
print("\n".join(out))
