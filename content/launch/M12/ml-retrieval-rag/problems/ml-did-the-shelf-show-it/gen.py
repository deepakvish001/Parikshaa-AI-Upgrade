import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, m, b, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        qq, mm, bb, kk = q, m, b, k
    else:
        qq, mm, bb, kk = rng.randint(1, q), rng.randint(1, m), rng.randint(1, b), rng.randint(1, k)
    rows, goods = [], []
    for _ in range(qq):
        size = mm if kind == "full" or rng.random() < 0.6 else rng.randint(0, mm)
        few = [rng.randrange(bb) for _ in range(3)]
        row = [rng.choice(few) if kind == "repeat" and j < mm - 2 else rng.randrange(bb) for j in range(size)]
        rows.append(row + [-1] * (mm - size))
        c = rng.randint(0, min(bb, 6))
        if kind == "none" and rng.random() < 0.7:
            c = 0
        if kind == "all":
            c = bb
        goods.append(sorted(rng.sample(range(bb), c)))
    out.append("%d %d %d %d" % (qq, mm, bb, kk))
    out += [" ".join(map(str, r)) for r in rows]
    out += [" ".join(map(str, [len(g)] + g)) for g in goods]
print("\n".join(out))
