import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "big":
    w = h = 10**5
elif mode == "thin":
    w, h = 10**5, rng.randint(1, 3)
elif mode == "close":
    w = h = 60000
else:
    w, h = rng.randint(1, n), rng.randint(1, n)
traps = set()
if mode == "close":
    for i in range(1, 1501):
        traps.add((i, i))
else:
    want = 1500 if mode in ("big", "thin") else rng.randint(0, min((w + 1) * (h + 1) - 2, 2 * n))
    while len(traps) < want:
        p = (rng.randint(0, w), rng.randint(0, h))
        if p != (0, 0) and p != (w, h):
            traps.add(p)
rows = sorted(traps)
rng.shuffle(rows)
print(w, h, len(rows))
for x, y in rows:
    print(x, y)
