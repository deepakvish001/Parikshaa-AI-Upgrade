import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, maxd, maxp = A[1], A[2], A[3], A[4]
rows = []
for i in range(n):
    d = rng.randint(1, maxd)
    p = rng.randint(1, maxp)
    if kind == "same":
        d = maxd
    elif kind == "early":
        d = min(rng.randint(1, maxd) for _ in range(4))
    elif kind == "late":
        d = max(rng.randint(1, maxd) for _ in range(4))
    elif kind == "gap":
        # dear orders due at the far end, cheap ones due early: the first full day is far from the deadline
        far = i % 5 != 0
        d = maxd if far else rng.randint(1, max(1, maxd // 2))
        p = rng.randint(maxp // 2 + 1, maxp) if far else rng.randint(1, max(1, maxp // 2))
    elif kind == "steps":
        size = max(2, maxd // 6)
        d = min(maxd, (rng.randint(1, maxd) + size - 1) // size * size)
    elif kind == "flat":
        p = maxp
    elif kind == "up":
        d = min(maxd, i + 1)
        p = min(maxp, i + 1)
    elif kind == "down":
        d = max(1, maxd - i)
        p = max(1, maxp - i)
    elif kind == "huge" and i % 3 == 0:
        d = 10**9 - rng.randint(0, 5)
    rows.append((d, p))
if kind not in ("up", "down"):
    rng.shuffle(rows)
print(n)
for d, p in rows:
    print(d, p)
