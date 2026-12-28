import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    E = n if kind in ("full", "steps") else rng.randint(1, n)
    k = kind if kind not in ("mix", "full") else rng.choice(["blown", "leak", "overfit", "stuck", "short", "fine", "both"])
    if kind == "steps":
        k = "stuck" if i % 2 else "leak"
    wait = rng.randint(1, max(1, min(1000, E // 3)))
    noise = rng.choice([0.0, 0.01, 0.05])
    good = round(rng.uniform(0.2, 0.9), 2)
    pace = 5 / E
    T, V = [], []
    turn = rng.randint(1, E)
    for e in range(1, E + 1):
        a = 0.15 + 2 * math.exp(-pace * e)
        b = a * 1.1 + 0.05
        if k in ("stuck", "short"):
            a = 1.0 + 2 * math.exp(-(4 * pace if k == "stuck" else pace / 3) * e)
            b = a * 1.05 + 0.1
        if k == "leak" and e >= turn or k == "both" and rng.random() < 0.7:
            b = a * 0.6
        if k == "overfit" and e > turn:
            b = b + 2.0 * (e - turn) / E
        if k == "both" and e > turn:
            a = a * (1 + 1.5 * (e - turn) / E)
            b = b * (1 + 1.5 * (e - turn) / E)
        if k == "blown" and e > turn:
            a = min(1e5, a * 1.3 ** (e - turn))
            b = min(1e5, b * 1.4 ** (e - turn))
        T.append("%.4f" % max(0.001, a * (1 + rng.uniform(-noise, noise))))
        V.append("%.4f" % max(0.001, b * (1 + rng.uniform(-noise, noise))))
    if k == "blown" and rng.random() < 0.6:
        at = rng.randint(1, E)
        for e in range(at - 1, E):
            (T if rng.random() < 0.5 else V)[e] = rng.choice(["nan", "inf"])
    out += ["%d %s %d" % (E, good, wait), " ".join(T), " ".join(V)]
print("\n".join(out))
