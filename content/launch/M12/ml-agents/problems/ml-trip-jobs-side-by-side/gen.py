import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "chain", "bigloop")
    k = n if big else rng.randint(1, n)
    name = list(range(k))
    rng.shuffle(name)
    rows = set()
    if kind == "chain":
        rows = {(i, i + 1) for i in range(k - 1)}
    want = m if big else rng.randint(0, m)
    for _ in range(want):
        if k < 2:
            break
        i = rng.randrange(k - 1)
        j = rng.randint(i + 1, min(k - 1, i + (50 if big else k)))
        rows.add((i, j))
    if kind in ("loop", "bigloop") and k > 1:
        i = rng.randrange(k - 1)
        j = min(k - 1, i + rng.randint(1, 3 if not big else 2000))
        rows |= {(x, x + 1) for x in range(i, j)}
        rows.add((j, i))
    rows = [(name[a], name[b]) for a, b in sorted(rows)]
    rng.shuffle(rows)
    top = 1000 if big else rng.choice([2, 4, 9])
    out.append("%d %d %d" % (k, len(rows), rng.randint(3, 30) if big else rng.randint(1, min(k, 4))))
    out.append(" ".join(str(rng.randint(1, top)) for _ in range(k)))
    out += ["%d %d" % r for r in rows]
print("\n".join(out))
