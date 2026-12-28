import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, g, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "rising", "falling")
    a = g if big else rng.randint(1, g)
    out.append(str(a))
    for _ in range(a):
        b = k if big else rng.randint(1, k)
        tight = {"loose": 0, "tight": 1, "rising": 0, "falling": 0}.get(kind, rng.choice([0, 0, 1]))
        top = rng.choice([3, 20, 1000])
        cost = [rng.randint(1, top) for _ in range(b)]
        high = 0.002 if big else rng.choice([0.3, 0.95])
        stop = [0.0 if rng.random() < 0.15 else round(rng.uniform(0, high), 4) for _ in range(b)]
        if kind in ("rising", "falling"):
            cost = sorted((rng.randint(1, 1000) for _ in range(b)), reverse=kind == "rising")
            stop = [0.0005] * b
        catch = [round(rng.uniform(0, 0.001 if big else rng.choice([0.4, 0.99])), 4) for _ in range(b)]
        out += ["%d %d" % (b, tight), " ".join(map(str, cost)), " ".join("%.4f" % x for x in stop), " ".join("%.4f" % x for x in catch)]
print("\n".join(out))
