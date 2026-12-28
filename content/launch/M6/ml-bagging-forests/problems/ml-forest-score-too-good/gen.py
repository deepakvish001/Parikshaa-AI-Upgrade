import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, m, n, C, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c, d = T, m, n, C
    else:
        a, b, c, d = rng.randint(1, T), rng.randint(1, m), rng.randint(1, n), rng.randint(2, C)
        if kind == "same":
            b = c
        if kind == "all":
            b = m
    y = [rng.randrange(d) for _ in range(c)]
    piles = [[rng.randrange(c) for _ in range(b)] for _ in range(a)]
    out.append("%d %d %d %d" % (a, b, c, d))
    out += [" ".join(map(str, p)) for p in piles]
    for p in piles:
        own = set(p)
        row = []
        for i in range(c):
            sure = 0.97 if i in own else (0.35 if kind == "tie" else 0.6)
            row.append(y[i] if rng.random() < sure else rng.randrange(d))
        out.append(" ".join(map(str, row)))
    out.append(" ".join(map(str, y)))
print("\n".join(out))
