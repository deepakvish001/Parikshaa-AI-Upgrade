import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = rng.randint(1, top)
    if kind == "full":
        n = rng.randint(top - top // 4, top)
    k = rng.randint(0, n)
    if kind == "more":
        k = rng.randint(0, min(400, n + 4))
    if kind == "ends":
        k = rng.choice([0, 1, n - 1, n, min(400, n + 1)])
    if kind == "half":
        n = rng.randint(max(1, top // 2), top)
        k = n // 2
    out.append("%d %d" % (n, k))
print("\n".join(out))
