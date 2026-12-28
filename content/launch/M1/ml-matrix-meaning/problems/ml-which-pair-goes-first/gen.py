import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    p, q, r, s = [rng.randint(1, size) for _ in range(4)]
    if kind == "tie":
        p, q, r, s = rng.choice([(p, q, q, p), (p, p, p, p), (4, 3, 4, 6), (p, q, p, q), (6, 3, 2, 6)])
    if kind == "full":
        p = q = r = s = size
    if kind == "column":
        s = 1
    if kind == "row":
        p = 1
    if kind == "bc":
        p, q, r, s = size, 1, size, 1
    if kind == "ab":
        p, q, r, s = 1, size, 1, size
    out.append("%d %d %d %d" % (p, q, r, s))
    for h, w in ((p, q), (q, r), (r, s)):
        for _ in range(h):
            out.append(" ".join(str(rng.randint(0, 20)) for _ in range(w)))
print("\n".join(out))
