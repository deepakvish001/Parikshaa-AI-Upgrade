import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 200000 if kind in ("full", "wide") else rng.choice([2, 5, 12])
    share = {"none": 0.0, "many": 0.6}.get(kind, rng.choice([0.1, 0.3]))
    ill_gone = rng.choice([0.1, 0.9])
    turn = rng.randint(top // 4, 3 * top // 4)
    down = rng.random() < 0.5
    km, engine = [], []
    for _ in range(m):
        if rng.random() < share:
            km.append("nan")
            engine.append(int(rng.random() < ill_gone))
        else:
            v = rng.randint(0, top)
            km.append(str(v))
            engine.append(int(rng.random() < (0.8 if (v > turn) != down else 0.2)))
    if kind == "pure":
        engine = [rng.randint(0, 1)] * m
    least = 1 if rng.random() < 0.5 else rng.randint(1, max(1, m // 2))
    if kind == "full":
        least = rng.randint(1, m // 50)
    out += ["%d %d" % (m, least), " ".join(km), " ".join(map(str, engine))]
print("\n".join(out))
