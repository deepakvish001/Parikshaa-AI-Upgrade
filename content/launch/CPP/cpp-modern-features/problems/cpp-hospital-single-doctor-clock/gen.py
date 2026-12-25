import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
q = A[1]
M = A[2]
out = [str(q)]
t = 0
if kind == "huge": t = 999000000
for i in range(q):
    if kind == "burst": t += rng.choice([0, 0, 0, 1])
    elif kind == "gaps": t += rng.randint(0, 3 * M)
    elif kind == "exact": t += M * rng.choice([0, 1, 1, 2])
    elif kind == "huge": t += rng.randint(0, 100)
    else: t += rng.randint(0, M)
    t = min(t, 1000000000)
    if kind != "huge" and rng.random() < 0.3:
        out.append(f"look {t}")
        continue
    if kind == "huge": m = 10000000
    elif kind == "exact": m = M
    else: m = rng.randint(1, M)
    u = rng.randint(1, 3) if kind != "same" else 2
    out.append(f"arrive {t} {u} {m}")
print("\n".join(out))
