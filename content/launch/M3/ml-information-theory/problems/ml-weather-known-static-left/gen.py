import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, r, c, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, d = s, r, c
    else:
        a, b, d = rng.randint(1, s), rng.randint(1, r), rng.randint(1, c)
    out.append("%d %d %d" % (a, b, d))
    for _ in range(a):
        if kind == "free":
            u = [rng.randint(0, 4) for _ in range(b)]
            v = [rng.randint(0, 4) for _ in range(d)]
            rows = [[x * y for y in v] for x in u]
        elif kind == "tied":
            place = [rng.randrange(d) for _ in range(b)]
            rows = [[rng.randint(1, 9) if j == place[i] else 0 for j in range(d)] for i in range(b)]
        elif kind in ("full", "big"):
            rows = [[int(10 ** rng.uniform(0, 6)) if rng.random() < 0.8 else 0 for _ in range(d)] for _ in range(b)]
        else:
            rows = [[rng.choice([0, 0, 1, 2, 5]) for _ in range(d)] for _ in range(b)]
        if kind != "free" and rng.random() < 0.3:
            rows[rng.randrange(b)] = [0] * d
        if sum(map(sum, rows)) == 0:
            rows[rng.randrange(b)][rng.randrange(d)] = 1
        out += [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
