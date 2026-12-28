import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, w, l, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    V = n if kind == "full" else rng.randint(1, n)
    width = w if kind == "full" else rng.randint(1, w)
    longest = l if kind == "full" else rng.randint(1, l)
    alpha = rng.choice([0, 0.5, 1, 1, 0.7, 2, rng.randint(0, 200) / 100])
    top = {"tie": 4, "zero": 1, "mix": 16, "late": 16, "early": 16, "full": 80}[kind]
    out.append("%d %d %d %.2f" % (V, width, longest, alpha))
    for a in range(V):
        row = [rng.randint(0, top) for _ in range(V)]
        if kind == "late":
            row[0] = rng.randint(12, 30)
        if kind == "early":
            row[0] = rng.randint(0, 5)
        if kind == "full":
            row = [x + 4 for x in row]
            row[0] = rng.randint(4, 60)
        out.append(" ".join("%.2f" % (0.0 if x == 0 else -x / 4) for x in row))
print("\n".join(out))
