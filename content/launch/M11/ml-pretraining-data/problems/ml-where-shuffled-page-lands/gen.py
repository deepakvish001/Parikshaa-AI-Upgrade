import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A
out = [str(t)]
for _ in range(t):
    if kind == "small":
        n, B = rng.randint(1, 7), rng.randint(1, 5)
    elif kind == "tiny":
        n, B = rng.randint(1, 9), rng.choice([1, 2])
    elif kind == "huge":
        n = rng.randint(10 ** 14, 10 ** 15)
        B = rng.randint(10 ** 12, n)
    elif kind == "over":
        B = rng.randint(2, 10 ** 15)
        n = rng.randint(1, B)
    else:
        n = rng.randint(1, 10 ** rng.randint(1, 15))
        B = rng.randint(1, 10 ** rng.randint(0, 15))
    out.append("%d %d %d" % (n, B, q))
    for _ in range(q):
        i = rng.randrange(n)
        if kind in ("huge", "mix") and rng.random() < 0.7:
            first = max(0, i - B + 1)
            p = min(n - 1, first + int(B * rng.choice([0.1, 0.5, 1, 2, 3])))
        else:
            p = rng.randrange(n)
        if rng.random() < 0.1:
            p = n - 1
        out.append("%d %d" % (i, p))
print("\n".join(out))
