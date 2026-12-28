import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    if kind == "full":
        C, ph, pw, gh, gw = rng.choice([(3, 16, 8, 12, 20), (1, 8, 20, 40, 18), (4, 5, 4, 30, 50)])
        if t > 1:
            gh, gw = rng.randint(2, 6), rng.randint(2, 6)
            C, ph, pw = rng.randint(1, 3), rng.randint(1, 6), rng.randint(1, 6)
    else:
        C = 1 if kind == "grey" else rng.randint(1, 4)
        ph, pw = rng.randint(1, size), rng.randint(1, size)
        gh, gw = rng.randint(1, size), rng.randint(1, size)
        if kind == "square":
            pw, gw = ph, gh
        if kind == "strip":
            if rng.random() < 0.5:
                gh, ph = 1, 1
            else:
                gw, pw = 1, 1
    H, W = gh * ph, gw * pw
    op = "cut" if (i + seed) % 2 == 0 else "join"
    out.append("%s %d %d %d %d %d" % (op, H, W, C, ph, pw))
    out.append(" ".join(str(rng.randint(0, 255)) for _ in range(H * W * C)))
print("\n".join(out))
