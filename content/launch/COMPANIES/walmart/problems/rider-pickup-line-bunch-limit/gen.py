import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
c = rng.randint(1, 4)
ev = []
if kind in ("random", "few", "churn"):
    apps = 2 if kind == "few" else rng.randint(1, 5)
    share = 0.5 if kind == "churn" else 0.35
    for _ in range(q):
        ev.append(0 if rng.random() < share else rng.randint(1, apps))
elif kind == "one":
    c = rng.randint(1, 3)
    for _ in range(q):
        ev.append(0 if rng.random() < 0.4 else 7)
elif kind == "tight":
    c = 1
    ev = [rng.randint(0, 3) for _ in range(q)]
elif kind == "drain":
    while len(ev) < q:
        k = rng.randint(1, 4)
        g = rng.randint(1, 2)
        ev += [g] * k + [0] * (k + rng.randint(0, 1))
    ev = ev[:q]
elif kind == "big":
    c = rng.choice([2, 50, 1000, 100000])
    ev = [0 if rng.random() < 0.3 else rng.randint(1, rng.choice([3, 100, 100000])) for _ in range(q)]
elif kind == "distinct":
    c = 100000
    apps = list(range(1, 100001))
    rng.shuffle(apps)
    ev = apps[: q - q // 10] + [0] * (q // 10)
elif kind == "refill":
    c = 5
    ev = [rng.randint(1, 100000) for _ in range(q // 2)]
    while len(ev) < q:
        ev += [0, rng.randint(1, 100000)]
    ev = ev[:q]
elif kind == "giant":
    c = 100000
    ev = [100000] * (q // 2) + [0] * (q - q // 2)
if 0 not in ev:
    ev[-1] = 0
print(len(ev), c)
print(*ev)
