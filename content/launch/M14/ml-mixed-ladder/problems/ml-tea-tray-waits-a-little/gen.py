import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, last, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("rush", "single", "calm", "twenty")
    m = n if full else rng.randint(1, n)
    cups = rng.randint(1, 5)
    patience = rng.choice([0, 1, 2, 3, 5, 8, 15])
    trip = rng.randint(1, 8)
    if kind == "burst":
        spots = [rng.randint(0, last) for _ in range(3)]
        row = [rng.choice(spots) for _ in range(m)]
    elif kind == "even":
        gap = rng.randint(1, 4)
        row = [i * gap for i in range(m)]
        patience = gap * rng.randint(0, 5)
    else:
        row = [rng.randint(0, last) for _ in range(m)]
    if kind == "rush":
        cups, patience, trip = 32, 200, 300
    if kind == "single":
        cups, patience, trip = 1, 1000000, 9
    if kind == "calm":
        cups, patience, trip = 16, 60, 40
    if kind == "twenty":
        cups, patience, trip = rng.randint(2, 6), rng.randint(1, 30), rng.randint(1, 20)
    row.sort()
    out += ["%d %d %d %d" % (m, cups, patience, trip), " ".join(map(str, row))]
print("\n".join(out))
