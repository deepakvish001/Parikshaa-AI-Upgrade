import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, f, s, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    big = kind == "full"
    a = n if big else rng.randint(1, n)
    b = m if big else rng.randint(2, m)
    c = f if big else rng.randint(1, f)
    d = s if big else rng.randint(1, s)
    top = 25 if kind == "wild" else 1
    rate = rng.choice([0.05, 0.1, 0.3])
    reg = rng.choice([0, 0.01, 0.1])

    def rows(count, zero):
        got = []
        for _ in range(count):
            if got and kind == "same" and rng.random() < 0.6:
                got.append(rng.choice(got))
            elif zero and kind == "same" and rng.random() < 0.3:
                got.append(" ".join(["0"] * c))
            else:
                got.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(c)))
        return got

    P, Q = rows(a, True), rows(b, False)
    took = [[1 if rng.random() < 0.35 else 0 for _ in range(b)] for _ in range(a)]
    if kind == "same":
        took[0] = [rng.randint(0, 1)] * b
    lessons = []
    for _ in range(d):
        u = rng.randint(0, a - 1)
        i, j = rng.sample(range(b), 2)
        if took[u][j] > took[u][i]:
            i, j = j, i
        lessons.append("%d %d %d" % (u, i, j))
    out.append("%d %d %d %d %s %s" % (a, b, c, d, rate, reg))
    out += P + Q + lessons + [" ".join(map(str, r)) for r in took]
print("\n".join(out))
