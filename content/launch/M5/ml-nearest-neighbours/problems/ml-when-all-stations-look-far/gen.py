import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, D, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a, b, d = (n, m, D) if kind == "full" else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, D))
    step = 1000 if kind in ("full", "real") else rng.choice([1, 2, 4])
    f = rng.choice([0.0001, 0.001, 0.01, 0.1, 0.25, 0.5, 1.0]) if kind != "real" else rng.randint(1, 10000) / 10000
    past = [[rng.randint(0, step) / step for _ in range(d)] for _ in range(a)]
    new = [[rng.randint(0, step) / step for _ in range(d)] for _ in range(b)]
    if kind == "same":
        for i in range(b):
            if rng.random() < 0.6:
                cut = rng.randint(1, d)
                new[i][:cut] = rng.choice(past)[:cut]
    out.append("%d %d %d %.4f" % (a, b, d, f))
    out += [" ".join("%.3f" % x for x in row) for row in past + new]
print("\n".join(out))
