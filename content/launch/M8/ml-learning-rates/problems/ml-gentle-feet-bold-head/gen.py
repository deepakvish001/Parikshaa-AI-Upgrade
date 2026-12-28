import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = {"wide": 4, "deep": 20, "one": 1}.get(kind, rng.randint(1, 4))
    decay = rng.choice([0, 0.01, 0.1, 0.5])
    cap = rng.choice([0.5, 1, 2, 5])
    base = round(rng.uniform(0.2, 0.95) / (cap * (1 + decay)), 3)
    if kind in ("wide", "deep"):
        base = round(base / 40, 4)
    base = min(base, 1.0)
    out.append("%d %d %s %s %s %s %s" % (m, steps if kind in ("wide", "deep") else rng.randint(1, steps), base, rng.choice([1, 0.9, 0.65, 0.5]) if kind not in ("wide",) else 0.8, decay, rng.choice([0, 0.5, 0.9]), cap))
    for layer in range(m):
        if kind == "wide":
            shape = [[50, size // 50], [size], [5, 10, size // 50], [2, 5, 10, size // 100]][layer]
        else:
            axes = rng.choice([1, 2, 2, 3, 4])
            shape = [rng.randint(1, 3) for _ in range(axes)]
            shape[rng.randrange(axes)] = rng.randint(1, size)
        total = 1
        for v in shape:
            total *= v
        big = rng.choice([1, 5, 50])
        w = ["%.2f" % rng.uniform(-big, big) for _ in range(total)]
        goal = ["%.2f" % rng.uniform(-5, 5) for _ in range(total)]
        roll = rng.random()
        if kind == "zero" and roll < 0.5:
            w = ["0"] * total
            if roll < 0.15:
                goal = ["0"] * total
        out += [" ".join(map(str, [len(shape)] + shape)), " ".join(w), " ".join(goal)]
print("\n".join(out))
