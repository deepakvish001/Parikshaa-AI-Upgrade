import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, k) if kind in ("full", "newlast", "few") else (rng.randint(1, n), rng.randint(1, k))
    top = max(1, b // 2) if kind in ("few", "gap") else b
    share = {"none": 0.0, "newlast": 0.4, "many": 0.6}.get(kind, 0.15)
    row = [-1 if rng.random() < share else rng.randrange(top) for _ in range(a)]
    out += ["%d %d" % (a, b), " ".join(map(str, row))]
print("\n".join(out))
