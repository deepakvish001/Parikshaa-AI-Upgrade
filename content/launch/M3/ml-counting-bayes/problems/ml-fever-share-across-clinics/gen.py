import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 1000000 if kind in ("full", "uneven") else rng.choice([3, 20, 500])
    patients = [rng.randint(0, top) for _ in range(m)]
    rates = [round(rng.random(), rng.choice([1, 2, 4])) for _ in range(m)]
    if kind == "uneven":
        patients = [rng.choice([1, 2, 5, 900000, 1000000]) for _ in range(m)]
        rates = [round(rng.random() * (0.05 if w > 100 else 1), 4) for w in patients]
    if kind == "zero":
        rates = [0.0 if rng.random() < 0.7 else r for r in rates]
        patients = [0 if rng.random() < 0.4 else w for w in patients]
    if kind == "healthy":
        rates = [0.0 if w else r for w, r in zip(patients, rates)]
    if kind == "equal":
        patients = [rng.randint(1, 9)] * m
    if sum(patients) == 0:
        patients[rng.randrange(m)] = 1
        if kind == "healthy":
            rates = [0.0] * m
    out += [str(m), " ".join(map(str, patients)), " ".join("%.4f" % r for r in rates)]
print("\n".join(out))
