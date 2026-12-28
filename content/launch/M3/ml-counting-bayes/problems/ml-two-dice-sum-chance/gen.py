import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    a, b = rng.randint(1, top), rng.randint(1, top)
    if kind == "full":
        a, b = rng.randint(top // 2, top), rng.randint(top // 2, top)
    s = rng.randint(0, a + b + 2)
    if kind == "low":
        s = rng.randint(2, max(2, a))
    if kind == "edge":
        s = rng.choice([0, 1, 2, 3, a + b - 1, a + b, a + b + 1])
    if kind == "flat":
        a, b = rng.choice([(1, b), (a, 1)])
        s = rng.randint(1, a + b + 1)
    out.append("%d %d %d" % (a, b, s))
print("\n".join(out))
