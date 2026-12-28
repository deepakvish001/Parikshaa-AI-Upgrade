import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
KINDS = ["coin", "count", "wait", "bell"]
out = [str(t)]
for i in range(t):
    k = KINDS[i % 4] if kind in ("mix", "full", "plain") else kind
    m = n if kind == "full" else rng.randint(1, n)
    if k == "bell":
        m = max(m, 2)
    if k == "coin":
        p = rng.choice([0.0, 0.03, 0.5, 0.97, 1.0]) if kind != "full" else 0.001
        x = [str(int(rng.random() < p)) for _ in range(m)]
    elif k == "count":
        top = rng.choice([0, 1, 5, 30]) if kind != "full" else 1000
        x = [str(rng.randint(0, top)) for _ in range(m)]
    elif k == "wait":
        mean = rng.choice([0.01, 0.5, 20, 900])
        x = ["%.3f" % min(10000, max(0.001, rng.expovariate(1 / mean))) for _ in range(m)]
    else:
        mid, sd = rng.randint(-9000, 9000), rng.choice([0.01, 2, 90])
        x = ["%.3f" % (mid + sd * max(-9, min(9, rng.gauss(0, 1)))) for _ in range(m)]
        x[0], x[1] = "%.3f" % mid, "%.3f" % (mid + max(sd, 0.004))
    out += ["%s %d" % (k, m), " ".join(x)]
print("\n".join(out))
