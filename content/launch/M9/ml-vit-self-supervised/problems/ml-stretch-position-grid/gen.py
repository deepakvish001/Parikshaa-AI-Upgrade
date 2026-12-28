import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    gh, gw, nh, nw = [rng.randint(1, size) for _ in range(4)]
    D = rng.randint(1, 4)
    if kind == "same":
        nh, nw = gh, gw
    if kind == "up":
        nh, nw = gh * rng.randint(1, 3), gw * rng.randint(1, 3)
    if kind == "down":
        gh, gw = nh * rng.randint(1, 4), nw * rng.randint(1, 4)
    if kind == "strip":
        if rng.random() < 0.5:
            gh = 1
        else:
            gw = 1
    if kind == "full":
        gh, gw, nh, nw, D = rng.choice([(14, 20, 28, 33, 64), (24, 17, 30, 31, 64)])
    if kind == "long":
        gh, gw, nh, nw, D = 300, 90, 95, 299, 2
    out.append("%d %d %d %d %d" % (gh, gw, nh, nw, D))
    for _ in range(1 + gh * gw):
        out.append(" ".join("%.2f" % rng.uniform(-100, 100) if kind != "ramp" else str(rng.randint(-9, 9)) for _ in range(D)))
print("\n".join(out))
