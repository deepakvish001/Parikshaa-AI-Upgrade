import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, c = (n, d) if kind in ("full", "rarefull") else (rng.randint(1, n), rng.randint(1, d))
    share = {"rare": 0.12, "rarefull": 0.05, "one": rng.choice([0, 1])}.get(kind, 0.5)
    late = [1 if rng.random() < share else 0 for _ in range(a)]
    cols = []
    for _ in range(c):
        way = rng.choice(["noise", "leak", "back", "near", "same", "few"])
        big = 100000 if kind in ("full", "rarefull") else rng.choice([2, 4, 30])
        if way == "leak":
            col = [rng.randint(1, big) if y else -rng.randint(0, big) for y in late]
        elif way == "back":
            col = [-rng.randint(1, big) if y else rng.randint(0, big) for y in late]
        elif way == "near":
            col = [(1 if (y == 1) != (rng.random() < 0.04) else -1) * rng.randint(1, big) for y in late]
        elif way == "same":
            col = [rng.randint(-5, 5)] * a
        elif way == "few":
            col = [rng.randint(0, 2) for _ in range(a)]
        else:
            col = [rng.randint(-big, big) for _ in range(a)]
        cols.append(col)
    out.append("%d %d %d" % (a, c, rng.choice([0, 5, 10, 20, 34, 50])))
    out += [" ".join(map(str, r)) for r in zip(*cols)]
    out.append(" ".join(map(str, late)))
print("\n".join(out))
