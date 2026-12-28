import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    p, q = (m, n) if kind == "full" else (rng.randint(1, m), rng.randint(1, n))
    rows = []
    for i in range(p):
        if kind == "full":
            rows.append(["%.1f" % rng.uniform(-1000, 1000) for _ in range(q)])
        elif kind == "real":
            rows.append(["%.3f" % rng.uniform(-50, 50) for _ in range(q)])
        else:
            rows.append([str(rng.randint(-6, 6)) for _ in range(q)])
    if kind == "zero":
        rows[0][0] = "0"
    if kind == "bench":
        for i in range(1, p):
            rows[i][0] = "0"
    if kind == "near":
        rows[0][0] = rng.choice(["1000", "-1000"])
        for i in range(1, p):
            rows[i][0] = rng.choice(["0.001", "-0.001", "0"])
    out.append("%d %d" % (p, q))
    out += [" ".join(r) for r in rows]
print("\n".join(out))
