import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, r, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "units")
    a, b = (m, n) if full else (rng.randint(1, m), rng.randint(1, n))
    want = r if full else rng.randint(0, min(r, a, b))
    spots = set(rng.sample(range(a), want))
    if full and rng.random() < 0.5:
        spots = set(range(want - 5)) | set(rng.sample(range(want - 5, a), 5))
    base, rows = [], []
    for i in range(a):
        if i in spots:
            row = [rng.randint(-3, 3) if rng.random() < (0.8 if full else 0.6) else 0 for _ in range(b)]
            if kind == "near" and base and rng.random() < 0.7:
                old = rng.choice(base)
                row = [1000 * x for x in old]
                row[rng.randrange(b)] += 1
            base.append(row)
        elif base:
            row = [0] * b
            for old in rng.sample(base, min(len(base), rng.randint(1, 3))):
                c = rng.choice([-3, -2, -1, 1, 2, 3])
                row = [x + c * y for x, y in zip(row, old)]
        else:
            row = [0] * b
        power = 0
        if kind == "units" and rng.random() < 0.3 or kind in ("mix", "near") and rng.random() < 0.5:
            power = rng.choice([-10, -9, -4, -1, 1, 5, 7])
        rows.append(" ".join("0" if x == 0 else "%de%d" % (x, power) if power else str(x) for x in row))
    out += ["%d %d" % (a, b)] + rows
print("\n".join(out))
