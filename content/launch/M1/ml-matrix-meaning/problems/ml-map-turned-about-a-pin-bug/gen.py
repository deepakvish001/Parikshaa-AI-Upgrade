import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    px, py = (0, 0) if kind == "home" else (round(rng.uniform(-1000, 1000), 1), round(rng.uniform(-1000, 1000), 1)) if kind == "full" else (rng.randint(-9, 9), rng.randint(-9, 9))
    sx, sy = (1, 1) if kind == "plain" else (rng.choice([0.1, 0.5, 1, 2, 2.5, 10]), rng.choice([0.2, 0.5, 1, 3, 4, 10]))
    deg = rng.choice([90, -90, 180, 270, 360, 0, 450]) if kind == "quarter" else round(rng.uniform(-720, 720), 1)
    out += [str(m), "%s %s %s %s %s" % (px, py, sx, sy, deg)]
    for i in range(m):
        if kind == "full":
            out.append("%.1f %.1f" % (rng.uniform(-1000, 1000), rng.uniform(-1000, 1000)))
        elif i == 0 and rng.random() < 0.4:
            out.append("%s %s" % (px, py))
        else:
            out.append("%d %.2f" % (rng.randint(-20, 20), rng.uniform(-20, 20)))
print("\n".join(out))
