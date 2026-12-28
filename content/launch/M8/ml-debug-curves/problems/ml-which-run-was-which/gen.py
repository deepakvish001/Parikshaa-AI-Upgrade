import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, k, T, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = k if full else rng.randint(1, k)
    steps = T if full else rng.randint(3, T)
    d = 8 if full else rng.randint(1, 4)
    a = [round(rng.uniform(0.1, 2), 3) for _ in range(d)]
    start = [round(rng.choice([-1, 1]) * rng.uniform(0.1, 5), 3) for _ in range(d)]
    settings = []
    close = kind in ("close", "full")
    mid = rng.randint(10, 80)
    while len(settings) < m:
        rate = min(90, max(1, mid + rng.randint(-9, 9))) if close else rng.randint(1, 90)
        s = (rate, rng.randint(0, 40) if close else rng.randint(0, 95))
        if s not in settings:
            settings.append(s)
    logs = []
    for rate, mom in settings:
        w, v, log = list(start), [0.0] * d, []
        drift, wander = 0.0, 0.0
        if kind != "clean":
            drift = rng.gauss(0, 0.25 if close else 0.6)
        for s in range(steps):
            f = sum(x * y * y for x, y in zip(a, w)) / 2
            wander += 0 if kind == "clean" else rng.gauss(0, 0.05)
            log.append(min(1e6, f * math.exp(min(20, drift * s + wander))))
            for j in range(d):
                v[j] = mom / 100 * v[j] + a[j] * w[j]
                w[j] -= rate / 100 * v[j]
        logs.append(" ".join("%.6e" % x for x in log))
    rng.shuffle(logs)
    if kind == "twin":
        for _ in range(2):
            logs[rng.randrange(m)] = logs[rng.randrange(m)]
    out += ["%d %d %d" % (m, d, steps), " ".join(map(str, a)), " ".join(map(str, start))]
    out += ["%.2f %.2f" % (r / 100, b / 100) for r, b in settings] + logs
print("\n".join(out))
