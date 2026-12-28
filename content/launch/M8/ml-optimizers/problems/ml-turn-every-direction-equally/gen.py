import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, p_max, q_max, c, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        p, q, k, n, r = p_max, q_max, c, steps, 12
    else:
        p, q, k, n, r = rng.randint(1, p_max), rng.randint(1, q_max), rng.randint(1, c), rng.randint(1, steps), rng.randint(1, 8)
    out.append("%d %d %d %d %d %.3f %s" % (p, q, k, n, r, rng.uniform(0.01, 1), rng.choice([0, 0.5, 0.9, 0.95])))
    for b in range(k + 1):
        a = [rng.gauss(0, 1) for _ in range(p)]
        e = [rng.gauss(0, 1) for _ in range(q)]
        loud = 0 if b == 0 or kind == "plain" else rng.choice([3, 10])
        for i in range(p):
            row = [max(-99.0, min(99.0, rng.gauss(0, 1) + loud * a[i] * e[j])) for j in range(q)]
            if b and kind == "rank":
                row = [max(-99.0, min(99.0, round(3 * a[i]) * round(3 * e[j]))) for j in range(q)]
            if b and kind == "zero" and rng.random() < 0.6:
                row = [0.0] * q
            out.append(" ".join("%.3f" % x for x in row))
print("\n".join(out))
