import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = d if kind in ("full", "neg") else rng.randint(1, d)
    axis = rng.randint(-m, m - 1)
    if kind == "neg":
        axis = rng.randint(-m, -1)
    keep = rng.randint(0, 1)
    if kind == "keep":
        keep = 1
    if kind == "drop":
        keep = 0
    top = 1000000000 if kind in ("full", "neg") else 2 if kind == "ones" else 9
    out += ["%d %d %d" % (m, axis, keep), " ".join(str(rng.randint(1, top)) for _ in range(m))]
print("\n".join(out))
