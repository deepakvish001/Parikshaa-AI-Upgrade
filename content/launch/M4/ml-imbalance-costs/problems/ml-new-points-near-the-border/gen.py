import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, r, d, k, m, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    nn = n if full else rng.randint(4, n)
    rr = r if full else rng.randint(2, max(2, min(r, nn - 1)))
    kk = k if full else rng.randint(1, min(k, nn - 1))
    if kind == "even" and nn > 4:
        kk = rng.choice([2, 4])
    dd = d if full else rng.randint(1, d)
    mm = m if full else rng.randint(1, m)
    wide = {"tie": 2, "same": 1, "even": 4, "few": 6, "mix": 9, "wide": 1000}.get(kind, 1000)
    labels = [1] * rr + [0] * (nn - rr)
    rng.shuffle(labels)
    out.append("%d %d %d %d" % (nn, dd, kk, mm))
    for lab in labels:
        if full:
            row = [max(-1000, min(1000, round(rng.gauss(420 if lab else -60, 260)))) for _ in range(dd)]
        else:
            row = [rng.randint(-wide, wide) for _ in range(dd)]
        out.append(" ".join(map(str, row + [lab])))
    out.append(" ".join(str(rng.randrange(kk)) for _ in range(mm)))
    out.append(" ".join(str(rng.randint(0, 100)) for _ in range(mm)))
print("\n".join(out))
