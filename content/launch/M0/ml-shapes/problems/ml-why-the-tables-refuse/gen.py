import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "product" or (kind == "mix" and rng.random() < 0.4):
        p, q, s = [rng.randint(1, top) for _ in range(3)]
        r = q if rng.random() < 0.6 else rng.randint(1, top)
        out += ["matmul", "2 %d %d" % (p, q), "2 %d %d" % (r, s)]
        continue
    m = rng.randint(1, k)
    a = [rng.randint(1, top) for _ in range(m)]
    b = list(a)
    axis = rng.randint(-m, m - 1)
    b[axis] = rng.randint(1, top)
    if rng.random() < 0.5:
        for i in range(m):
            if rng.random() < 0.4:
                b[i] = rng.randint(1, top)
    if kind != "same" and rng.random() < 0.12:
        b.append(rng.randint(1, top))
        if rng.random() < 0.5:
            a, b = b, a
        if len(b) > 8 or len(a) > 8:
            a, b = a[:8], b[:8]
    out += ["concatenate %d" % axis, " ".join(map(str, [len(a)] + a)), " ".join(map(str, [len(b)] + b))]
print("\n".join(out))
