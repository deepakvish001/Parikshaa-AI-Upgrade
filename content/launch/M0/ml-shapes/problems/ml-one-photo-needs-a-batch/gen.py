import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    h, w = rng.randint(1, big), rng.randint(1, big)
    if kind == "full":
        h = w = big
    if kind == "wide" or (kind == "thin" and rng.random() < 0.5):
        h = 1
    elif kind in ("tall", "thin"):
        w = 1
    lo = rng.randint(0, 200)
    hi = rng.randint(lo, 255)
    out.append("%d %d" % (h, w))
    for _ in range(h):
        out.append(" ".join(str(rng.randint(lo, hi)) for _ in range(w)))
print("\n".join(out))
