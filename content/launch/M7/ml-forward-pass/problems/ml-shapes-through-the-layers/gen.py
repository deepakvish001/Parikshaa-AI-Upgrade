import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, layers, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = layers if kind == "full" else rng.randint(1, layers)
    n, d = rng.randint(1, top), rng.randint(1, top)
    if kind == "square":
        n = d
    ws, come = [], d
    broken = rng.randint(0, m - 1) if kind != "fits" and rng.random() < 0.6 else -1
    if kind == "last":
        broken = m - 1
    for k in range(m):
        c = come if kind == "square" and rng.random() < 0.5 else rng.randint(1, top)
        r = come
        if k == broken:
            r = c if kind == "turned" else rng.choice([d, n, come + 1, rng.randint(1, top)])
            if kind == "turned":
                c = come
            r = min(r, top)
        ws.append((r, c))
        come = c
    out.append("%d %d %d" % (n, d, m))
    out += ["%d %d" % w for w in ws]
print("\n".join(out))
