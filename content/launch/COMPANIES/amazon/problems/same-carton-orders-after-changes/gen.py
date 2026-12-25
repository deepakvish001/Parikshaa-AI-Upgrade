import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind == "distinct":
    for i in range(n):
        rows.append([(10**9 - i, 1000)])
elif kind == "distinctsmall":
    for i in range(n):
        rows.append([(i + 1, 1)])
elif kind == "same":
    for i in range(n):
        rows.append([(7, 2)])
elif kind == "cancel":
    for i in range(n // 2):
        x = rng.randint(1, 3)
        rows.append([(x, 5), (x, -5)] if i % 3 else [(x, -2)])
elif kind == "one":
    lines = []
    for i in range(n):
        lines.append((rng.randint(1, 10**9), rng.choice([-1000, -1, 1, 1000])))
    rows.append(lines)
else:
    top = 3 if n <= 50 else max(3, n // 20)
    bases = []
    for b in range(max(1, min(4, n) if n <= 50 else n // 8)):
        items = rng.sample(range(1, top + 1), rng.randint(1, 2))
        bases.append({x: rng.randint(1, 3) for x in items})
    for i in range(n):
        lines = []
        for x, q in rng.choice(bases).items():
            if q > 1 and rng.random() < 0.4:
                lines += [(x, 1), (x, q - 1)]
            elif rng.random() < 0.3:
                lines += [(x, q + 2), (x, -2)]
            else:
                lines.append((x, q))
        if rng.random() < 0.25:
            x = rng.randint(1, top)
            lines += [(x, rng.choice([-2, -1, 1, 2]))]
        rng.shuffle(lines)
        rows.append(lines)
    if n > 1000:
        kept, used = [], 0
        for r in rows:
            if used + len(r) > 40000:
                break
            used += len(r)
            kept.append(r)
        rows = kept
if not rows:
    rows = [[(1, -1)]]
print(len(rows))
for r in rows:
    print(len(r), " ".join(f"{a} {b}" for a, b in r))
