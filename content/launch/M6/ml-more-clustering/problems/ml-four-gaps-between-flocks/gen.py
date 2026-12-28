import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "thin")
    a, b, k = (n, m, d) if full else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, d))
    top = {"tiny": 2, "far": 1000, "full": 1000, "thin": 1000}.get(kind, 20)
    shift = 0 if kind in ("tiny", "over", "full") else rng.randint(-top // 2, top // 2)
    out.append("%d %d %d" % (a, b, k))
    for i in range(a + b):
        move = shift if i >= a else 0
        out.append(" ".join(str(max(-1000, min(1000, rng.randint(-top, top) + move))) for _ in range(k)))
print("\n".join(out))
