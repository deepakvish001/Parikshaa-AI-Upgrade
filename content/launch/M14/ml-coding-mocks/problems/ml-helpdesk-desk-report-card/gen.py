import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = 50 if kind == "full" else (1 if kind == "one" else rng.randint(2, 7))
    a = b = list(range(k))
    if kind == "lost":
        a = rng.sample(range(k), max(1, k // 2))
    if kind == "silent":
        b = rng.sample(range(k), max(1, k // 2))
    if kind == "apart":
        a, b = list(range(k // 2)), list(range(k // 2, k))
    if kind == "gaps":
        a = b = rng.sample(range(k), max(1, k - 2))
    real = [rng.choice(a) for _ in range(m)]
    sent = [r if (r in b and rng.random() < 0.6) else rng.choice(b) for r in real]
    out += ["%d %d" % (m, k), " ".join(map(str, real)), " ".join(map(str, sent))]
print("\n".join(out))
