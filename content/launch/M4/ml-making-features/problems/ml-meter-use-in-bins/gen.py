import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a, b, c = (n, n, q) if full else (rng.randint(1, n), rng.randint(1, n), rng.randint(1, q))
    if kind == "same":
        v = rng.randint(0, 500)
        old = [v] * a
        if rng.random() < 0.5:
            old[rng.randrange(a)] += rng.randint(1, 40)
        new = [max(0, v + rng.randint(-2, 2)) for _ in range(b)]
    elif kind == "zero":
        old = [0 if rng.random() < 0.6 else rng.randint(1, 60) for _ in range(a)]
        new = [rng.randint(0, 70) for _ in range(b)]
    elif kind == "tail":
        old = [min(100000, int(rng.expovariate(1 / 150))) for _ in range(a)]
        new = [rng.choice(old) if rng.random() < 0.7 else rng.randint(0, 100000) for _ in range(b)]
    else:
        top = 100000 if full else rng.choice([9, 40, 400])
        old = [rng.randint(top // 4, top) for _ in range(a)]
        new = [rng.randint(0, top) for _ in range(b)]
        if not full:
            new = [rng.choice(old) if rng.random() < 0.5 else x for x in new]
    out += ["%d %d %d" % (a, b, c), " ".join(map(str, old)), " ".join(map(str, new))]
print("\n".join(out))
