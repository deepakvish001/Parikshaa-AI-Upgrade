import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "cut", "same")
    a = q if full else rng.randint(1, q)
    b = m if full else rng.randint(1, m)
    k = rng.randint(1, b + 2)
    if kind == "cut":
        k = max(1, b // 10)
    top = 3 if kind in ("tie", "same") else 10000
    scores, grades = [], []
    for _ in range(a):
        high = rng.choice([0, 0, 1]) if kind == "poor" else rng.choice([1, 3, 5])
        g = [rng.randint(0, high) for _ in range(b)]
        if kind == "full":
            s = [min(1.0, max(0.0, x / 8 + rng.gauss(0.2, 0.2))) for x in g]
        else:
            s = [rng.random() for _ in g]
        scores.append(" ".join("%.4f" % (round(x * top) / top) for x in s))
        grades.append(" ".join(map(str, g)))
    out += ["%d %d %d" % (a, b, min(k, 60000))] + scores + grades
print("\n".join(out))
