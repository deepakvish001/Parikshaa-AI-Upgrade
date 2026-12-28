import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    width, height = rng.randint(200, 2000), rng.randint(150, 1500)
    near = rng.choice([0.1, 0.5, 1, 2])
    fx, fy = rng.uniform(0.4, 1.5) * width, rng.uniform(0.4, 1.5) * width
    s = rng.choice([0, 0, rng.uniform(-50, 50)])
    K = [[fx, s, width / 2 + rng.uniform(-20, 20)], [0, fy, height / 2 + rng.uniform(-20, 20)], [0, 0, 1]]
    q = [rng.gauss(0, 1) for _ in range(4)]
    d = math.sqrt(sum(a * a for a in q))
    w, x, y, z = [a / d for a in q]
    R = [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
         [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
         [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]]
    C = [round(rng.uniform(-30, 30), 2) for _ in range(3)]
    out.append("%d %d %d %g" % (m, width, height, near))
    out += [" ".join("%.4f" % a for a in r) for r in K]
    out += [" ".join("%.15f" % a for a in r) for r in R]
    out.append(" ".join("%.2f" % a for a in C))
    for _ in range(m):
        Z = rng.uniform(near, 40) if rng.random() < 0.75 else rng.uniform(-20, near)
        cam = [Z * rng.uniform(-0.9, 0.9) * width / fx, Z * rng.uniform(-0.9, 0.9) * height / fy, Z]
        p = [sum(R[i][j] * cam[i] for i in range(3)) for j in range(3)]
        roll = rng.random()
        if kind == "far" and roll < 0.6 or roll < 0.15:
            row = p + [0]
        else:
            h = rng.choice([1, 1, 2, -1, -0.5, rng.uniform(-3, -0.2), rng.uniform(0.2, 3)])
            if kind == "minus":
                h = -abs(h)
            row = [(p[j] + C[j]) * h for j in range(3)] + [h]
        out.append(" ".join("%.4f" % a for a in row[:3]) + (" 0" if row[3] == 0 else " %.4f" % row[3]))
print("\n".join(out))
