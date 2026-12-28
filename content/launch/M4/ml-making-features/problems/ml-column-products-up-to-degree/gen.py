import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, degree, once, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, g, s = n, d, degree, once
    else:
        a, b, g, s = rng.randint(1, n), rng.randint(1, d), rng.randint(1, degree), rng.randint(0, 1) if once == 2 else once
    out.append("%d %d %d %d" % (a, b, g, s))
    for _ in range(a):
        if kind == "whole":
            row = [str(rng.randint(-3, 3)) for _ in range(b)]
        elif kind == "ones":
            row = [rng.choice(["0", "1", "-1", "0.5"]) for _ in range(b)]
        else:
            row = ["%.2f" % (rng.randint(-500, 500) / 100) for _ in range(b)]
        out.append(" ".join(row))
q = rng.randint(1, 50)
out.append(str(q))
for _ in range(q):
    big = rng.choice([3, 6, 40, 1000])
    out.append("%d %d %d" % (rng.randint(1, big), rng.randint(1, 5), rng.randint(0, 1)))
print("\n".join(out))
