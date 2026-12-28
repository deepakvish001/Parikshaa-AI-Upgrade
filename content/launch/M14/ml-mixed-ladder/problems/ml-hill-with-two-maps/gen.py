import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(4, max(4, n))
    if kind == "few":
        m = rng.choice([1, 3, 3])
    q = [rng.gauss(0, 1) for _ in range(4)]
    size = sum(v * v for v in q) ** 0.5
    e, x, y, z = [v / size for v in q]
    r = [[1 - 2 * (y * y + z * z), 2 * (x * y - e * z), 2 * (x * z + e * y)],
         [2 * (x * y + e * z), 1 - 2 * (x * x + z * z), 2 * (y * z - e * x)],
         [2 * (x * z - e * y), 2 * (y * z + e * x), 1 - 2 * (x * x + y * y)]]
    s = rng.uniform(0.3, 1.6)
    noise = rng.choice([0, 0.2, 2])
    move = [rng.uniform(-20, 20) for _ in range(3)]
    middle = [rng.uniform(-12, 12) for _ in range(3)]
    mirror = kind == "mirror" or (kind == "full" and rng.random() < 0.5)
    still = rng.choice([0, 1]) if kind == "same" else -1
    fixed = [round(rng.uniform(-30, 30), 3) for _ in range(3)]
    out.append(str(m))
    for _ in range(m):
        p = [middle[j] + rng.gauss(0, 1) * (7, 4.5, 2.5)[j] for j in range(3)]
        if kind == "level":
            p[2] = 0.0
        c = [p[0], p[1], -p[2]] if mirror else p
        o = [s * sum(r[i][j] * c[j] for j in range(3)) + move[i] + rng.gauss(0, 1) * noise for i in range(3)]
        if still == 0:
            p = fixed
        if still == 1:
            o = fixed
        k = rng.choice([1, 1, 2, 100]) if kind == "trust" else rng.randint(1, 9)
        out.append(" ".join("%.3f" % max(-100, min(100, v)) for v in p + o) + " %d" % k)
print("\n".join(out))
