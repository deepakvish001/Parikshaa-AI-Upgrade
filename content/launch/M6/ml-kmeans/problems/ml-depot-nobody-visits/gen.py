import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = rng.randint(1, 3)
    q = min(m, k) if kind == "full" else rng.randint(1, min(m, k))
    top = {"tiny": 4, "same": 1}.get(kind, 100)
    pts = [[rng.randint(0, top) for _ in range(d)] for _ in range(m)]
    dep = []
    for j in range(q):
        r = rng.random()
        if kind == "last":
            r = 0.9 if j >= q // 2 else 0.1
        if kind == "all" and j:
            r = 0.9
        if r < 0.5:
            dep.append(list(rng.choice(pts)))
        elif r < 0.7 and dep:
            dep.append(list(rng.choice(dep)))
        else:
            dep.append([rng.randint(120, 200) for _ in range(d)])
    out.append("%d %d %d %d" % (m, d, q, 10 if kind == "full" else rng.randint(1, 5)))
    out += [" ".join(map(str, p)) for p in pts + dep]
print("\n".join(out))
