import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "third"):
        both = n
        na = n // 2 if kind == "full" else n // 3
    else:
        both = rng.randint(2, n)
        na = rng.randint(1, both - 1)
    row = [rng.randint(0, top) for _ in range(both)]
    if kind == "same":
        row = [rng.randint(0, top)] * both
    if kind == "two":
        lo, hi = rng.randint(0, top), rng.randint(0, top)
        row = [rng.choice([lo, hi]) for _ in range(both)]
    if kind == "apart":
        row.sort()
        if rng.random() < 0.5:
            row.reverse()
    if kind in ("full", "third"):
        row = [min(top, h + (top // 20 if i < na else 0)) for i, h in enumerate(row)]
    out += ["%d %d" % (na, both - na), " ".join(map(str, row[:na])), " ".join(map(str, row[na:]))]
print("\n".join(out))
