import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, e, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "swap", "broad")
    dim = d if big else rng.randint(1, d)
    many = e if big else rng.randint(1, e)
    lam = 0.5 if kind in ("swap", "low", "broad") else rng.randint(5, 200) / 10
    top = 1 if kind in ("swap", "broad") else 2 if big else rng.choice([1, 3, 5])
    w = [rng.gauss(0, 1) for _ in range(dim)]
    old, live, number = [], [], 0
    out.append("%d %.1f %d" % (dim, lam, many))

    def row():
        if old and kind in ("low", "same") and rng.random() < 0.5:
            return rng.choice(old)
        x = [rng.randint(-top, top) for _ in range(dim)]
        if len(old) < 50:
            old.append(x)
        return x

    def hours(x):
        return max(-50.0, min(50.0, sum(a * b for a, b in zip(w, x)) + rng.gauss(0, 2)))

    for i in range(many):
        r = rng.random()
        if kind == "broad":
            r = 0.34 * r if i % 3 else 0.35 + 0.65 * r
        if i == many - 1 or r < 0.35:
            out.append("ask " + " ".join(map(str, row())))
        elif r < (0.7 if kind == "swap" and len(live) < 200 else 0.62 if kind == "swap" else 0.78) or not live:
            x = row()
            number += 1
            live.append(number)
            out.append("add %.1f %s" % (hours(x), " ".join(map(str, x))))
        elif r < 0.93:
            k = live.pop(rng.randrange(len(live)))
            out.append("remove %d" % k)
        else:
            out.append("fix %d %.1f" % (rng.choice(live), rng.uniform(-50, 50)))
print("\n".join(out))
