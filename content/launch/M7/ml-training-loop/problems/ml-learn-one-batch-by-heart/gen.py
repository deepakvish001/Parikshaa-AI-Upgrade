import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = 32 if kind == "full" else rng.randint(1, 6)
    d = 8 if kind == "full" else rng.randint(1, 4)
    k = kind if kind not in ("mix", "full") else rng.choice(["heart", "fight", "wild", "slow"])
    if kind == "full":
        k = rng.choice(["fight", "slow"])
    top = 2.0
    w = [rng.uniform(-3, 3) for _ in range(d)]
    b = rng.uniform(-3, 3)
    rows = []
    for _ in range(n):
        x = [round(rng.uniform(-top, top), 2) for _ in range(d)]
        rows.append(x + [round(sum(p * q for p, q in zip(w, x)) + b, 3)])
    if k == "fight":
        if n == 1:
            rows.append(list(rows[0]))
            n = 2
        rows[1] = rows[0][:d] + [round(rows[0][d] + rng.choice([-1, 1]) * rng.uniform(2, 6), 3)]
    rate = {"heart": rng.choice([0.05, 0.08, 0.1]), "fight": 0.05, "wild": rng.choice([1.5, 2.5, 4.0]), "slow": 0.0001}[k]
    bar = rng.choice([0.01, 0.05, 0.3]) if k != "fight" else 0.01
    steps = most if kind == "full" else rng.randint(1, most)
    out.append("%d %d %s %s %d" % (n, d, rate, bar, steps))
    for r in rows:
        out.append(" ".join("%g" % v for v in r))
print("\n".join(out))
