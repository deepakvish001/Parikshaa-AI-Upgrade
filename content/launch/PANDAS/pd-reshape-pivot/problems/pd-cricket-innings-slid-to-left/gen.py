import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
pool = ["anu", "bhim", "chand", "disha", "eklavya", "gopal"]
print(t)
for _ in range(t):
    p = size if kind == "big" else rng.randint(1, size)
    m = 12 if kind == "big" else rng.randint(1, 8)
    if kind in ("far", "big"):
        ks = rng.sample(range(1, 100), m)
    elif kind == "tens":
        ks = rng.sample([1, 2, 3, 9, 10, 11, 12, 20], m)
    else:
        ks = list(range(1, m + 1))
    cols = ["%s_%d" % (s, k) for k in ks for s in ("runs", "balls")]
    rng.shuffle(cols)
    print(p, m)
    print(*cols)
    names = [rng.choice(pool) + str(i) for i in range(p)]
    rng.shuffle(names)
    miss = {"idle": 75, "none": 100, "full": 0}.get(kind, 30)
    for name in names:
        cell = {}
        for k in ks:
            out = rng.randint(1, 100) <= miss
            balls = 0 if kind == "ducks" and rng.randint(1, 2) == 1 else rng.randint(0, 200)
            cell["runs_%d" % k] = "-" if out else (0 if balls == 0 else rng.randint(0, 200))
            cell["balls_%d" % k] = "-" if out else balls
        print(name, *[cell[c] for c in cols])
