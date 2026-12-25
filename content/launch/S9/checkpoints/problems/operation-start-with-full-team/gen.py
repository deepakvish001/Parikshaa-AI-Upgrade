import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
rows = []
p = q = d = 1
if kind == "random":
    for _ in range(n):
        a = rng.randrange(top)
        rows.append((rng.choice("SA"), a, rng.randint(a + 1, min(top, a + 1 + top // 2))))
    p = rng.randint(1, max(1, n // 4))
    q = rng.randint(1, max(1, n // 4))
    d = rng.randint(1, max(1, top // 4))
elif kind in ("relay", "gap"):
    # two chains of back to back slots; with "gap" one minute is missing near the end
    half = max(1, n // 2)
    step = max(1, top // half)
    for role in "SA":
        for i in range(half):
            a = i * step
            b = a + step
            if kind == "gap" and role == "A" and i == half * 3 // 4:
                a += 1
            if a < b:
                rows.append((role, a, b))
    d = half * step if kind == "relay" else max(1, half * step // 5)
elif kind == "never":
    for _ in range(n):
        a = rng.randrange(top)
        rows.append(("S", a, rng.randint(a + 1, top)))
    d = 1
elif kind == "late":
    # many doctors all the time, but the last anaesthetist needed comes near the end
    half = max(1, n // 2)
    rows += [("S", i, top) for i in range(half)]
    rows += [("A", top - top // 10 - i % 3, top) for i in range(max(1, n - half))]
    p, q, d = half, max(1, n - half), max(1, top // 20)
elif kind == "stairs":
    for i in range(n):
        role = "SA"[i % 2]
        rows.append((role, i, top - i))
    p = q = max(1, n // 4)
    d = max(1, top - n - 2)
rng.shuffle(rows)
print(len(rows), min(p, len(rows)), min(q, len(rows)), d)
for row in rows:
    print(*row)
