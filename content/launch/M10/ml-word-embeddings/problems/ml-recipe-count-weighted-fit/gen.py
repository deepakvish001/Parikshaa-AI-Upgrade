import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, R0, C0, d0, s0, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    R = R0 if full else rng.randint(1, R0)
    C = C0 if full else rng.randint(1, C0)
    d = d0 if full else rng.randint(1, d0)
    steps = s0 if full else rng.randint(1, s0)
    top = rng.choice([1, 5, 10, 100])
    power = rng.choice([0.5, 0.75, 1, 1.5])
    if kind == "flat":
        power = 0
    rate = rng.choice([0.05, 0.1, 0.3, 0.5])

    def count():
        if rng.random() < (0.5 if kind in ("holes", "flat") else 0.25):
            return "0"
        if kind == "common" and rng.random() < 0.3:
            return str(rng.randint(top, 100000))
        if kind == "halves":
            return "%.2f" % (rng.randint(1, 300) / 100)
        return str(rng.randint(1, 2 * top + 1))

    out.append("%d %d %d %d %d %s %s" % (R, C, d, steps, top, power, rate))
    out += [" ".join(count() for _ in range(C)) for _ in range(R)]
    row = lambda n: " ".join("%.2f" % rng.uniform(-1, 1) for _ in range(n))
    for rows in (R, C):
        out += [row(d) for _ in range(rows)]
        out.append(row(rows))
print("\n".join(out))
