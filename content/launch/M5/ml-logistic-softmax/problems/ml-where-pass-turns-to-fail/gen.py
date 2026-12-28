import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, c = n, d
    else:
        a, c = rng.randint(1, n), rng.randint(1, d)
        if a == c:
            a += 1
    if kind == "tie":
        s = round(rng.uniform(0.5, 3), 2)
        w = [rng.choice([-s, s, 0.0, round(s / 2, 2)]) for _ in range(c)]
    elif kind == "minus":
        w = [round(rng.uniform(-9, 1), 2) for _ in range(c)]
    else:
        w = [round(rng.uniform(-10, 10), 2) for _ in range(c)]
    if all(x == 0 for x in w):
        w[rng.randrange(c)] = -1.5
    q = 0.5 if kind == "half" else round(rng.choice([rng.uniform(0.001, 0.1), rng.uniform(0.9, 0.999), rng.uniform(0.1, 0.9)]), 3)
    b = round(rng.uniform(-10, 10), 2)
    reach = 1000 if kind in ("full", "far") else 3
    out.append("%d %d %.2f %.3f" % (a, c, b + 0.0, q))
    out.append(" ".join("%.2f" % (x + 0.0) for x in w))
    for _ in range(a):
        out.append(" ".join("%.2f" % (round(rng.uniform(-reach, reach), 2) + 0.0) for _ in range(c)))
print("\n".join(out))
