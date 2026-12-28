import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, lanes, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a, b = (n, q) if kind in ("full", "skew") else (rng.randint(1, n), rng.randint(1, q))
    if kind in ("mix", "zero"):
        pool = rng.sample(range(1, 3 * lanes), lanes)
    else:
        pool = list({rng.randint(1, 10 ** 9) for _ in range(lanes)})
    rich = {c: rng.randint(0, 100000 if kind != "mix" else 50) for c in pool}
    old = []
    for _ in range(a):
        c = pool[0] if kind == "skew" and rng.random() < 0.6 else rng.choice(pool)
        old.append(c)
    spent = [min(100000, max(0, rich[c] + rng.randint(-20, 20))) for c in old]
    new = []
    for _ in range(b):
        r = rng.random()
        c = rng.choice(old) if r < 0.6 else rng.choice(pool)
        if r > 0.85:
            c = min(10 ** 9, max(1, c + rng.choice([-1, 1])))
        new.append(c)
    m = 0 if kind == "zero" else rng.choice([0, 1, 2, 5, 20, 1000])
    if kind in ("full", "skew"):
        m = rng.randint(3, 60)
    out += ["%d %d %d" % (a, b, m), " ".join(map(str, old)), " ".join(map(str, spent)), " ".join(map(str, new))]
print("\n".join(out))
