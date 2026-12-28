import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, n, top, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    ss = s if kind in ("full", "long") else rng.randint(1, s)
    nn = n if kind in ("full", "long") else rng.randint(1, n)
    lift = rng.choice([1.5, 2, 3]) if kind not in ("full", "long") else 1.1
    a, b = rng.choice([0.01, 0.05, 0.1, 0.2]), rng.choice([0.02, 0.05, 0.12, 0.25])
    if kind == "long":
        a, b = 0.001, 0.002
    shares = sorted(rng.choice([1, 5, 10, 20, 50, 100]) for _ in range(ss)) if kind != "full" else [100] * ss
    total = [rng.randint(0, top) for _ in range(nn)]
    peak = rng.choice([0.02, 0.05, 0.1])
    base = [round(max(0.0001, peak * (1 + 0.8 * ((i // 5) % 3 - 1))), 4) for i in range(nn)]
    most = sum(x * shares[-1] // 100 for x in total)
    mid = sum(base) / nn
    q = mid * {"same": 1, "broken": lift, "between": (1 + lift) / 2, "full": 1.045, "long": 1.05}[kind]
    bad, at = [], 0
    for x in range(1, most + 1):
        if rng.random() < q:
            bad.append(x)
        if len(bad) >= 50000 // t:
            break
    out.append("%d %d %g %g %g" % (ss, nn, lift, a, b))
    out += [" ".join(map(str, shares)), " ".join(map(str, total)), " ".join("%.4f" % x for x in base)]
    out.append(" ".join(map(str, [len(bad)] + bad)))
print("\n".join(out))
