import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    H, a, m = rng.randint(1, 3), rng.randint(1, n), rng.randint(1, n)
    e, g = rng.randint(1, 5), rng.randint(2, 10)
    c = e + rng.randint(1, 8)
    top = 1000 if kind == "loud" else 3
    if kind == "big":
        H, a, m, c = 4, n // 2, n, e + 16
    qpos = [rng.randint(0, 60) for _ in range(a)]
    kpos = [rng.randint(0, 60) for _ in range(m)]
    if kind == "big":
        qpos = [rng.randint(0, 1000000) for _ in range(a)]
        kpos = [rng.randint(0, 1000000) for _ in range(m)]
    if kind == "edges":
        H, c = 1, e + 16
        base = rng.randint(400000, 600000)
        qpos = [base] * a
        far = []
        for j in range(20):
            for more in (-1, 0, 0, 1):
                if e * g ** j <= 400000:
                    far.append(e * g ** j + more)
        kpos = [base + rng.choice([-1, 1]) * rng.choice(far) for _ in range(m)]
    out.append("%d %d %d %d %d %d" % (H, a, m, c, e, g))
    out.append(" ".join(map(str, qpos)))
    out.append(" ".join(map(str, kpos)))
    for _ in range(H):
        out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(2 * c)))
    for _ in range(H * a):
        out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(m)))
print("\n".join(out))
