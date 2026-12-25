import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

hours, m, k, top, kind = A[1], A[2], A[3], A[4], A[5]
rows = []
tiles = min(hours, max(1, m // 3))
if kind == "fine":
    tiles = min(hours, max(1, m * 4 // 5))
if kind == "few":
    tiles = min(hours, m, 3)
cuts = sorted(rng.sample(range(1, hours), tiles - 1)) if tiles > 1 else []
for a, b in zip([0] + cuts, cuts + [hours]):
    rows.append((a + 1, b))
wide = max(1, 3 * hours // max(1, tiles))
while len(rows) < m:
    a = rng.randint(1, hours)
    if kind == "wild":
        b = rng.randint(a, hours)
    elif kind == "touch" and cuts:
        a = rng.choice([0] + cuts) + 1
        later = [c for c in cuts[:200] if c >= a] or [hours]
        b = rng.choice(later)
    elif kind == "dust":
        b = min(hours, a + rng.randint(0, 1))
    else:
        b = min(hours, a + rng.randint(0, wide))
    rows.append((a, b))
if kind == "hole":
    x = rng.randint(2, max(2, hours - 1))
    fixed = []
    for a, b in rows:
        if a <= x <= b:
            a, b = (a, x - 1) if a < x else (min(hours, x + 1), max(b, min(hours, x + 1)))
        fixed.append((a, b))
    rows = fixed
out = []
for a, b in rows:
    pay = rng.randint(1, top)
    if kind in ("long", "fine"):
        pay = min(top, max(1, (b - a + 1) * top // (2 * wide) + rng.randint(-2, 2)))
    elif kind == "flat":
        pay = top
    elif kind == "wild":
        pay = max(1, top - rng.randint(0, max(0, top // 4)))
    out.append((a, b, pay))
rng.shuffle(out)
print(hours, m, k)
for row in out:
    print(*row)
