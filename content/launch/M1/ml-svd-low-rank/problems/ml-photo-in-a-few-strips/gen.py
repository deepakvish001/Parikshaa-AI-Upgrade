import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "photo")
    p = m if fixed else rng.randint(1, m)
    c = n if fixed else rng.randint(1, n)
    w = q if fixed else rng.randint(1, q)
    pix, num = (1, rng.choice([1, 2])) if fixed else (rng.randint(1, 8), rng.randint(1, 3))
    if kind == "flat":
        a, b = [rng.randint(0, 15) for _ in range(p)], [rng.randint(0, 15) for _ in range(c)]
        rows = [[x * y for y in b] for x in a]
    elif kind == "photo":
        # soft light, a few boxes and a little grain
        boxes = [(rng.randrange(p), rng.randrange(c), rng.randint(2, p), rng.randint(2, c), rng.randint(-60, 60)) for _ in range(12)]
        rows = []
        for i in range(p):
            here = [x for x in boxes if x[0] <= i < x[0] + x[2]]
            rows.append([min(255, max(0, 90 + 60 * i // p + 50 * j // c + sum(x[4] for x in here if x[1] <= j < x[1] + x[3]) + rng.randint(-4, 4))) for j in range(c)])
    else:
        top = rng.choice([1, 9, 255])
        rows = [[rng.randint(0, top) for _ in range(c)] for _ in range(p)]
    strip, plain = num * (1 + p + c), pix * p * c
    limits = []
    for _ in range(w):
        how = rng.random()
        if how < 0.15:
            limits.append(plain + rng.choice([-1, 0, 1]))
        elif how < 0.6:
            limits.append(strip * rng.randint(0, min(p, c) + 1) + rng.choice([-1, 0, 0, 1]))
        else:
            limits.append(rng.randint(0, plain + 5))
    out.append("%d %d %d %d %d" % (p, c, pix, num, w))
    out += [" ".join(map(str, r)) for r in rows]
    out.append(" ".join(str(min(1000000, max(0, v))) for v in limits))
print("\n".join(out))
