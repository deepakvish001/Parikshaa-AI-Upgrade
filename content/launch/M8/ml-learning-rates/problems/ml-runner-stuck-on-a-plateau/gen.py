import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(max(1, n // 2), n)
    rate = round(rng.uniform(0.05, 5), 4)
    factor = round(rng.uniform(0.2, 0.9), 2)
    patience = rng.randint(0, 3) if kind != "full" else rng.randint(5, 60)
    rest = rng.randint(0, 4) if kind != "full" else rng.randint(0, 80)
    gain = 0.0 if kind == "tie" else round(rng.uniform(0.01, 0.2), 4)
    if kind == "creep":
        gain, patience = round(rng.uniform(0.05, 0.2), 4), rng.randint(3, 6)
    smallest = round(max(0.000001, rate * rng.choice([1, 0.3, 0.05, 0.001])), 6)
    if smallest > rate:
        smallest = rate
    level, best, losses = rng.uniform(1, 4), None, []
    for i in range(m):
        if rng.random() < (0.3 if kind == "nan" else 0.03):
            losses.append("nan")
            continue
        if kind == "tie":
            v = rng.randint(1, 6) / 4
        elif kind == "creep":
            level *= rng.uniform(0.95, 0.99)
            v = level
        elif kind == "full":
            v = 0.05 + 4 / (1 + i / 300) ** 0.6 * rng.uniform(0.97, 1.1)
        else:
            level *= rng.choice([0.7, 0.93, 1, 1.05])
            v = level * rng.uniform(0.9, 1.1)
        v = max(0.001, min(900, round(v, 4)))
        if gain and best is not None and abs(v - best * (1 - gain)) < 0.000001:
            v = round(v + 0.0003, 4)
        if best is None or v < best * (1 - gain):
            best = v
        losses.append("%.4f" % v)
    out += ["%d %.4f %.2f %d %.4f %d %.6f" % (m, rate, factor, patience, gain, rest, smallest), " ".join(losses)]
print("\n".join(out))
