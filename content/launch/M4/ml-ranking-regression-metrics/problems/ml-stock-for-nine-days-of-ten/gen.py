import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = q if kind == "full" else rng.randint(1, q)
    taus = rng.sample(range(1, 100), b)
    if kind == "sorted":
        taus.sort()
    out += ["%d %d" % (a, b), " ".join("%.2f" % (x / 100) for x in taus)]
    order = sorted(range(b), key=lambda j: taus[j])
    for _ in range(a):
        top = 4 if kind == "small" else 60 if kind != "full" else 100000
        y = rng.randint(0, top)
        vals = sorted(rng.randint(0, top) for _ in range(b))
        if b > 1 and rng.random() < (0.02 if kind == "full" else 0.4):
            i = rng.randrange(b - 1)
            vals[i], vals[i + 1] = vals[i + 1], vals[i]
        if kind == "messy":
            rng.shuffle(vals)
        row = [0] * b
        for j, v in zip(order, vals):
            row[j] = v
        if rng.random() < 0.2:
            y = rng.choice(row)
        out.append(" ".join(map(str, [y] + row)))
print("\n".join(out))
