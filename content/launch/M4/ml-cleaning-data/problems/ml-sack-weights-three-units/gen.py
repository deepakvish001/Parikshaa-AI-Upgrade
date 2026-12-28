import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = n if kind in ("full", "blank") else rng.randint(1, n)
    if kind == "three":
        factor = [1000, 1, 40000]
    elif kind == "tie":
        factor = rng.choice([[1000, 100000], [100000, 1000], [1000, 1000, 1], [10, 1000, 100000], [100000, 10, 10, 1000]])
    else:
        factor = [rng.choice([1, 5, 28, 454, 1000, 1000, 5000, 37324, 40000, 100000, 1000000]) for _ in range(rng.randint(1, 6))]
    m = 50 if kind == "full" else rng.randint(1, 4)
    usual = [rng.choice([rng.randint(50, 2000), rng.randint(5000, 100000)]) for _ in range(m)]
    if kind == "tie":
        usual = [rng.randint(1, 99) * 1000 for _ in range(m)]
    weight, unit, item = [], [], []
    for _ in range(k):
        i = rng.randrange(m)
        f = rng.choice(factor)
        if kind == "tie" and rng.random() < 0.7:
            w = usual[i] // rng.choice([1, 10, 100])
        else:
            w = round(usual[i] * 1000 / f * rng.uniform(0.4, 2.2))
        weight.append(min(100000000, max(1, w)))
        unit.append(-1 if rng.random() < (0.95 if kind == "blank" else 0.6) else rng.randrange(len(factor)))
        item.append(i)
    show = lambda row: " ".join("%d.%03d" % (x // 1000, x % 1000) for x in row)
    out += ["%d %d %d" % (k, len(factor), m), show(factor), show(usual), show(weight), " ".join(map(str, unit)), " ".join(map(str, item))]
print("\n".join(out))
