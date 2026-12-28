import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, m) if kind in ("full", "same", "steps") else (rng.randint(1, n), rng.randint(1, m))
    top = {"full": 10 ** 6, "steps": 300, "tie": 4, "wide": 10 ** 6}.get(kind, 20)
    old = [rng.randint(0, top) for _ in range(a)]
    if kind == "same":
        old = [rng.randint(1, 9)] * a
    if kind == "ends":
        lo, hi = sorted(rng.sample(range(2, 30), 2))
        old = [rng.choice([lo, lo, hi, hi, rng.randint(lo, hi)]) for _ in range(a)]
    if kind == "steps":
        old = [v * 3000 for v in old]
        top = 10 ** 6
    new = [rng.choice(old) if rng.random() < 0.2 else rng.randint(0, min(10 ** 6, top + 12)) for _ in range(b)]
    out += ["%d %d" % (a, b), " ".join(map(str, old)), " ".join(map(str, new))]
print("\n".join(out))
