import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    q, m = (r, n) if kind == "full" else (rng.randint(1, r), rng.randint(1, n))
    if kind == "square":
        q = m = rng.randint(2, r)
    share = {"nofraud": 0.0, "allfraud": 1.0, "rare": 0.03, "full": 0.05}.get(kind, rng.choice([0.2, 0.5]))
    truth = [1 if rng.random() < share else 0 for _ in range(m)]
    out += ["%d %d" % (q, m), " ".join(map(str, truth))]
    for _ in range(q):
        hit, noise = rng.choice([(0.9, 0.1), (0.3, 0.3), (0.0, 0.2), (0.0, 0.0), (1.0, 1.0), (0.2, 0.05)])
        out.append(" ".join("1" if rng.random() < (hit if f else noise) else "0" for f in truth))
print("\n".join(out))
