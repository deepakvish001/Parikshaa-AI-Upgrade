import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, B, T, V, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(c)]
for _ in range(c):
    full = kind in ("full", "copy", "uneven")
    b = B if full else rng.randint(1, B)
    n = T if full else rng.randint(1, T)
    v = V if full else rng.randint(2, V)
    words = [[rng.randrange(v) for _ in range(n)] for _ in range(b)]
    agent = []
    for i in range(b):
        row, now = [], rng.randint(0, 1)
        for _ in range(n):
            if rng.random() < 0.3:
                now = 1 - now
            row.append(now)
        if kind == "none":
            row = [1] + [0] * (n - 1)
        if kind == "uneven":
            row = [1] * n if i % 2 else [0] * (n - 1) + [1]
        agent.append(row)
    wide = {"big": 10000.0, "small": 1.0}.get(kind, 6.0)
    out.append("%d %d %d" % (b, n, v))
    out += [" ".join(map(str, r)) for r in words]
    out += [" ".join(map(str, r)) for r in agent]
    for i in range(b):
        for t in range(n):
            s = [rng.uniform(-wide, wide) for _ in range(v)]
            if kind == "copy":
                s[words[i][t]] = 20.0
            if kind == "uneven" and i % 2:
                s = [x - 5 for x in s]
                if t + 1 < n:
                    s[words[i][t + 1]] = 9.0
            out.append(" ".join("%.3f" % x for x in s))
print("\n".join(out))
