import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        r, d, E, k = n, 2, 8, 3
    else:
        r, d, E = rng.randint(1, n), rng.randint(1, 3), rng.randint(1, 6)
        k = rng.randint(1, E)
    percent = rng.choice([25, 50, 75, 100, 110, 125, 150])
    if kind == "tight":
        percent = rng.choice([1, 10, 20, 33, 50])
    if kind == "roomy":
        percent = rng.choice([200, 300, 400])
    if kind == "float":
        # percent * n * k / (100 E) is whole, and 110 % is not exact in floats
        percent, E = rng.choice([110, 55, 70, 140, 35, 115]), rng.choice([2, 4, 5])
        k = rng.randint(1, E)
        r = max(1, n // (20 * E)) * 20 * E if n >= 20 * E else 20 * E
    fav = rng.sample(range(E), min(E, 2))
    out.append("%d %d %d %d %d" % (r, d, E, k, percent))
    for _ in range(r):
        out.append(" ".join("%.2f" % rng.uniform(-9, 9) for _ in range(d)))
    for _ in range(r):
        row = [rng.randint(-4, 4) / 2 for _ in range(E)]
        if kind == "tie":
            row = [rng.choice([0, 0.5]) for _ in range(E)]
        else:
            for e in fav:
                row[e] += 1.5
        shift = rng.choice([-990, 990]) if kind == "tight" else 0
        out.append(" ".join("%.1f" % (v + shift) for v in row))
    for _ in range(2 * E):
        out.append(" ".join("%.2f" % rng.uniform(-9, 9) for _ in range(d)))
print("\n".join(out))
