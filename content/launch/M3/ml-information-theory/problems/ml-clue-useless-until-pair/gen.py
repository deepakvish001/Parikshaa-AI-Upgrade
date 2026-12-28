import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "wide")
    r, c = (n, m) if big else (rng.randint(1, n), rng.randint(2, m))
    top = 7 if big else rng.randint(1, 3)
    rows = [[rng.randint(0, top) for _ in range(c)] for _ in range(r)]
    a, b = rng.sample(range(c), 2)
    skew = rng.random() < 0.5
    for row in rows:
        if skew and rng.random() < 0.7:
            row[a] = 0
        if kind in ("secret", "full", "wide"):
            y = (row[a] + row[b]) % (top + 1)
            if rng.random() < (0.3 if big else 0.1):
                y = rng.randint(0, top)
        elif kind == "copy":
            y = row[a] if rng.random() < 0.8 else rng.randint(0, top)
            row[b] = row[a]
        elif kind == "same":
            y = top
        else:
            y = rng.randint(0, top)
        if big and rng.random() < 0.35:
            row[(a + 1) % c if (a + 1) % c != b else (a + 2) % c] = y
        row.append(y)
    out.append("%d %d" % (r, c))
    out += [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
