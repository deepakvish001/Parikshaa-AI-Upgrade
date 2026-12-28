import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for c in range(t):
    r = n if kind == "full" else rng.randint(1, n)
    m = 5 if kind == "full" else rng.randint(1, 5)
    rule = ["hold", "middle"][c % 2] if kind != "tiny" else rng.choice(["hold", "hold", "middle"])
    step = rng.choice([0.001, 0.05, 0.1, 0.25, 0.5, 1.0, 2.0, 3.7, 10.0])
    rates = []
    for _ in range(r):
        p = rng.random()
        if kind == "tiny":
            a = rng.choice([-1, 1]) * rng.uniform(1, 9) * 10.0 ** rng.randint(-15, -5)
        elif kind == "fast":
            a = -rng.uniform(1, 10) * 10.0 ** rng.randint(1, 5)
        elif p < 0.15:
            a = 0.0
        elif p < 0.3:
            a = -rng.uniform(1, 9) * 10.0 ** rng.randint(-14, -4)
        elif p < 0.4:
            a = min(100.0, rng.uniform(0, 0.99) / step)
        else:
            a = -rng.uniform(0.01, 4) / rng.choice([1, step])
        rates.append(a)
    out.append("%d %d %s %s" % (r, m, step, rule))
    out.append(" ".join("0" if a == 0 else "%.6g" % a for a in rates))
    for _ in range(r):
        out.append(" ".join("%.2f" % rng.uniform(-900, 900) for _ in range(m)))
print("\n".join(out))
