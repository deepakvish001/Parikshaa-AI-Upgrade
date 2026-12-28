import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, T, N, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    full = kind == "full"
    a = T if full else rng.randint(1, T)
    b = N if full else rng.randint(1, N)
    gamma = rng.choice([0.9, 0.99, 1]) if kind != "any" else rng.choice([0, 0.5, 1])
    lam = rng.choice([0.5, 0.95, 1]) if kind != "any" else rng.choice([0, 0.5, 1])
    out.append("%d %d %g %g" % (a, b, gamma, lam))
    for _ in range(2 * a + 1):
        out.append(" ".join("%g" % round(rng.uniform(-9, 9), 1) for _ in range(b)))
    ends = []
    for t in range(a):
        for i in range(b):
            p = {"full": 0.03, "none": 0, "last": 0.9 if t == a - 1 else 0.1, "bells": 0.4}.get(kind, 0.25)
            if rng.random() < p:
                k = 2 if kind == "bells" and rng.random() < 0.7 else rng.randint(1, 3)
                ends.append("%d %d %d %g" % (t, i, k, 0 if k == 1 else round(rng.uniform(-9, 9), 1)))
    rng.shuffle(ends)
    out.append(str(len(ends)))
    out += ends
print("\n".join(out))
