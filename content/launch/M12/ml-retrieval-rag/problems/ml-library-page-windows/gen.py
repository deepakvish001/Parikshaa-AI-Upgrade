import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, size, overlap, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        m, s, o = n, size, overlap
    else:
        m, s = rng.randint(0, n), rng.randint(1, size)
        o = rng.randint(0, s - 1)
        if kind == "thick":
            o = s - 1
        if kind == "exact":
            m = s + (s - o) * rng.randint(0, 4)
        if kind == "onemore":
            m = s + (s - o) * rng.randint(0, 4) + 1
        if kind == "short":
            m = rng.randint(1, s)
    out.append("%d %d %d" % (m, s, o))
    if m:
        out.append(" ".join(str(rng.randint(0, 9 if kind == "mix" else 99999)) for _ in range(m)))
print("\n".join(out))
