import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "rare")
    a = n if full else rng.randint(1, n)
    b = m if full else rng.randint(1, m)
    w = [rng.randint(0, 1000 if kind != "tie" else 3) for _ in range(a)]
    r = rng.randrange(b)
    if kind == "rare":
        w = [1] * a
        r = 5 * (a - 1) % b
    if kind == "zero":
        w = [rng.choice([0, b, 2 * b if 2 * b <= 1000 else b]) if rng.random() < 0.7 else x for x in w]
    out += ["%d %d %d" % (a, b, r), " ".join(map(str, w))]
    for _ in range(a):
        if kind == "tie":
            row = [0] * 10
            for d in rng.sample(range(10), 4):
                row[d] = 250
        elif kind == "rare":
            low = rng.choice([1, 2])
            row = [1000 - low, 0, 0, 0, 0, low, 0, 0, 0, 0]
        else:
            row = [0] * 10
            some = rng.sample(range(10), 2 if kind == "holes" else rng.randint(1, 10))
            for d in some:
                row[d] = 1
            for _ in range(rng.randint(3, 20)):
                row[rng.choice(some)] += rng.randint(1, 100)
            whole = sum(row)
            row = [max(1, x * 1000 // whole) if x else 0 for x in row]
            row[max(range(10), key=lambda d: row[d])] += 1000 - sum(row)
        out.append(" ".join("%.3f" % (x / 1000) for x in row))
print("\n".join(out))
