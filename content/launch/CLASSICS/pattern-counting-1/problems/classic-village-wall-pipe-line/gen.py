import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, k, w, kind = A[1], A[2], A[3], A[4]
def split(parts):
    cuts = sorted(rng.sample(range(1, w), parts - 1))
    return [b - a for a, b in zip([0] + cuts, cuts + [w])]
rows = []
if kind == "random":
    for _ in range(m):
        rows.append(split(rng.randint(1, min(k, w))))
elif kind == "full":
    for _ in range(m):
        rows.append(split(min(k, w)))
elif kind == "solid":
    rows = [[w] for _ in range(m)]
elif kind == "same":
    one = split(min(k, w))
    rows = [one[:] for _ in range(m)]
elif kind == "last":
    spot = w - 1
    for i in range(m):
        rows.append([spot, 1] if i % 4 else [w])
    rows[0] = [w]
elif kind == "nofirst":
    rows = [[w]]
    spot = rng.randint(1, w - 1)
    for _ in range(m - 1):
        rows.append([spot, w - spot])
else:
    one = [1] * (k - 1) + [w - (k - 1)]
    rows = [one[:] for _ in range(m)]
print(m)
for row in rows:
    print(len(row), *row)
