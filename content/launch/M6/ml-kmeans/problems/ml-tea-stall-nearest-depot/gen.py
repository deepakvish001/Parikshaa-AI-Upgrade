import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, span, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    q = k if kind == "full" else rng.randint(1, k)
    depots = [(rng.randint(-span, span), rng.randint(-span, span)) for _ in range(q)]
    if kind == "line":
        depots = [(x, 0) for x, y in depots]
    if kind == "same":
        depots = [rng.choice(depots[:2]) for _ in range(q)]
    if kind == "corner":
        depots = [(rng.choice([-span, span]), rng.choice([-span, span])) for _ in range(q)]
    stalls = [(rng.randint(-span, span), rng.randint(-span, span)) for _ in range(m)]
    out.append("%d %d" % (m, q))
    out += ["%d %d" % p for p in stalls + depots]
print("\n".join(out))
