import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, K, kind = A[0], A[1], A[2], A[3]


def number(v):
    return "%.8f" % v if abs(v) < 1000 else "%.4f" % v


out = [str(t)]
made = 0
while made < t:
    k = K if kind in ("full", "deep") else rng.randint(0, K)
    d = 0.0 if kind == "still" and rng.random() < 0.3 else round(rng.uniform(-3, 3), 2)
    shape = "wave" if kind == "deep" else rng.choice(["wave", "exp", "poly", "free"])
    a = rng.choice([-1, 1]) * round(rng.uniform(1, 50), 2)
    if shape == "wave":
        w, p = rng.uniform(0.5, 1.3), rng.uniform(0, 6.28)
        f = [a * w ** j * math.sin(p + j * math.pi / 2) for j in range(k + 1)]
        truth = a * math.sin(p + w * d)
    elif shape == "exp":
        w = rng.choice([-1, 1]) * rng.uniform(0.3, 1.2)
        f = [a * w ** j for j in range(k + 1)]
        truth = a * math.exp(w * d)
    elif shape == "poly":
        f = [rng.randint(-9, 9) if j < 4 else 0 for j in range(k + 1)]
        truth = sum(f[j] * d ** j / math.factorial(j) for j in range(k + 1)) + rng.choice([0, 0, 0.3])
    else:
        f = [rng.uniform(-20, 20) for _ in range(k + 1)]
        truth = rng.uniform(-60, 60)
    tol = rng.choice([0.0001, 0.01, 0.5, 3]) if kind != "still" else rng.choice([0.00002, 0.02])
    f = [number(v) for v in f]
    truth = number(truth)
    total, weight, fine = 0.0, 1.0, True
    for j in range(k + 1):
        if j:
            weight *= d / j
        total += float(f[j]) * weight
        if abs(abs(total - float(truth)) - tol) < 2e-6:
            fine = False
    if fine:
        out += ["%d %.2f %s %.5f" % (k, d, truth, tol), " ".join(f)]
        made += 1
print("\n".join(out))
