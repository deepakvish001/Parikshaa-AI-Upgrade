import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        v, k, q = V, d, m
    else:
        v, k, q = rng.randint(4, V), rng.randint(1, d), rng.randint(1, m)
    E = []
    for i in range(v):
        if kind == "tie" and E and rng.random() < 0.5:
            f = rng.randint(1, 3)
            row = [x * f for x in rng.choice(E)]
            row = [max(-1000, min(1000, x)) for x in row] if max(map(abs, row)) > 1000 else row
        elif kind in ("tie", "zero"):
            row = [rng.randint(-2, 2) for _ in range(k)]
            if kind == "zero" and rng.random() < 0.4:
                row = [0] * k
        else:
            f = rng.choice([0.1, 1, 10, 90])
            row = [round(rng.uniform(-10, 10) * f, 2) for _ in range(k)]
        E.append(row)
    out.append("%d %d %d" % (v, k, q))
    out += [" ".join(map(str, r)) for r in E]
    for _ in range(q):
        ask = [rng.randint(0, v - 1) for _ in range(3)]
        if kind == "same" and rng.random() < 0.7:
            ask[rng.randint(0, 2)] = ask[rng.randint(0, 2)]
        out.append(" ".join(map(str, ask)))
print("\n".join(out))
