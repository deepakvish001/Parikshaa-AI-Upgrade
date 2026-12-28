import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = q if kind == "full" else rng.randint(1, q)
    b = m if kind == "full" else rng.randint(1, m)
    p = {"full": 0.05, "rare": 0.1, "many": 0.6}.get(kind, 0.3)
    rows = []
    for _ in range(a):
        r = [1 if rng.random() < p else 0 for _ in range(b)]
        if kind == "late":
            r = [0] * b
            r[-1 - rng.randint(0, min(1, b - 1))] = 1
        if kind == "rare" and rng.random() < 0.4:
            r = [0] * b
        rows.append(" ".join(map(str, r)))
    c = rng.randint(1, 6)
    ks = [rng.randint(1, b + (3 if kind != "full" else 0)) for _ in range(c)]
    if rng.random() < 0.3:
        ks[-1] = ks[0]
    if kind == "full":
        ks += [b, 200000, 1]
    out += ["%d %d %d" % (a, b, len(ks))] + rows + [" ".join(map(str, ks))]
print("\n".join(out))
