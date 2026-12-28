import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind, Q, top, rounds = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for case in range(t):
    k = kind if kind != "mix" else rng.choice(["plain", "tie", "cut", "far", "flat", "steep"])
    full = kind in ("long", "many")
    q = Q if full else rng.randint(1, Q)
    r = rounds if full else rng.randint(1, rounds)
    sizes = [top if full else rng.randint(1, top) for _ in range(q)]
    n = sum(sizes)
    M = rng.randint(1, 6) if not full else 30
    cut = rng.randint(1, 3) if k == "cut" else (10 if full else rng.randint(top, top + 5))
    sigma = rng.choice(["1", "1", "0.5", "2"]) if k != "steep" else rng.choice(["3", "0.1", "2.5"])
    rate = rng.choice(["0.1", "0.3", "1"])
    reg = rng.choice(["0.01", "1", "0.1", "10"])
    grades, scores = [], []
    for s in sizes:
        only = rng.randint(0, 4)
        if k == "flat" and rng.random() < 0.6:
            only = rng.choice([0, 0, 3])
            grades += [only] * s
        else:
            grades += [rng.choice([0, 0, 0, 1, 1, 2, 3, 4]) for _ in range(s)]
        if k == "tie":
            scores += [rng.choice([0, 0.5, -1]) for _ in range(s)]
        elif k == "far":
            scores += [round(rng.uniform(-500, 500), 4) for _ in range(s)]
        else:
            scores += [round(rng.gauss(0, 1.5), 4) for _ in range(s)]
    out.append("%d %d %d %d %s %s %s" % (q, M, r, cut, sigma, rate, reg))
    out.append(" ".join(map(str, sizes)))
    out.append(" ".join(map(str, grades)))
    out.append(" ".join("%g" % v for v in scores))
    for _ in range(r):
        out.append(" ".join(str(rng.randrange(M)) for _ in range(n)))
print("\n".join(out))
