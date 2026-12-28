import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, m, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c = T, m, n
    else:
        a, b, c = rng.randint(1, T), rng.randint(1, m), rng.randint(1, n)
        if kind == "square":
            b = c
    out.append("%d %d %d" % (a, b, c))
    for _ in range(a):
        if kind == "few":
            pool = [rng.randrange(c) for _ in range(2)]
            row = [rng.choice(pool) for _ in range(b)]
        elif kind == "high":
            row = [rng.randint(c // 2, c - 1) for _ in range(b)]
        else:
            row = [rng.randrange(c) for _ in range(b)]
        out.append(" ".join(map(str, row)))
print("\n".join(out))
