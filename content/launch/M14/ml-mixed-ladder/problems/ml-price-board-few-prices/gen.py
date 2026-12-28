import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, top, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "groups") else rng.randint(1, n)
    q = k if kind in ("full", "groups") else rng.randint(1, k)
    if kind == "groups":
        mids = [rng.randint(1, top) for _ in range(q + 3)]
        p = [min(top, max(1, rng.choice(mids) + rng.randint(-top // 60, top // 60))) for _ in range(m)]
    elif kind == "equal":
        names = [rng.randint(1, top) for _ in range(2)]
        p = [rng.choice(names) for _ in range(m)]
    else:
        p = [rng.randint(1, top) for _ in range(m)]
    w = [rng.choice([1, 1, 2, 1000]) if kind == "heavy" else rng.randint(1, 1000 if kind == "full" else 9) for _ in range(m)]
    out += ["%d %d" % (m, q), " ".join(map(str, p)), " ".join(map(str, w))]
print("\n".join(out))
