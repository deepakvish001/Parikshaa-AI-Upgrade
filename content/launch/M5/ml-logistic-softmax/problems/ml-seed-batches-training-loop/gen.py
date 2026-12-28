import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, passes, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "long"):
        a, c, e = n, d, passes
        size = rng.choice([64, 100, 150]) if kind == "full" else 400
        shift = rng.randint(1, 10 ** 9)
    else:
        a, c, e = rng.randint(2, n), rng.randint(1, d), rng.randint(1, passes)
        if a == c:
            a += 1
        size = rng.randint(1, a)
        if kind == "short":
            size = rng.randint(a // 2 + 1, max(a - 1, a // 2 + 1))
        if kind == "whole":
            size = rng.choice([a, a + 3, 20000])
        if kind == "single":
            size = 1
        shift = rng.choice([1, 2, a - 1, a, a + 1, rng.randint(0, 10 ** 9)])
    rate = rng.choice([0.05, 0.1, 0.3, 0.5] if kind != "whole" else [0.5, 1, 2])
    out.append("%d %d %d %d %d %.2f" % (a, c, size, e, shift, rate))
    order = list(range(a))
    rng.shuffle(order)
    out.append(" ".join(map(str, order)))
    hidden = [rng.gauss(0, 1) for _ in range(c)]
    for i in range(a):
        x = [round(max(-10, min(10, rng.gauss(0, 1))), 3) + 0.0 for _ in range(c)]
        s = sum(u * v for u, v in zip(hidden, x)) + rng.gauss(0, 1)
        out.append(" ".join("%.3f" % v for v in x) + " %d" % (s > 0.3))
print("\n".join(out))
